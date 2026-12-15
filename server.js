const express=require('express');
const {DatabaseSync}=require('node:sqlite');
const {randomBytes}=require('node:crypto');
function createApp(file='urls.db'){
 const db=new DatabaseSync(file);
 db.exec('CREATE TABLE IF NOT EXISTS urls(code TEXT PRIMARY KEY, url TEXT NOT NULL)');
 const app=express(); app.use(express.json()); app.use(express.static('public'));
 app.post('/api/shorten',(req,res)=>{
 let url; try{url=new URL(req.body.url);if(!['http:','https:'].includes(url.protocol))throw Error();}catch{return res.status(400).json({error:'Valid HTTP(S) URL required'});}
 let code; do{code=randomBytes(6).toString('base64url')}while(db.prepare('SELECT code FROM urls WHERE code=?').get(code));
 db.prepare('INSERT INTO urls VALUES (?,?)').run(code,url.href);
 res.status(201).json({code,shortUrl:'/s/'+code});
 });
 app.get('/s/:code',(req,res)=>{const row=db.prepare('SELECT url FROM urls WHERE code=?').get(req.params.code);return row?res.redirect(row.url):res.status(404).json({error:'Not found'});});
 app.locals.db=db;return app;
}
if(require.main===module)createApp().listen(process.env.PORT||3000);
module.exports={createApp};
