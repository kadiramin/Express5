import express from 'express'
const router = express.Router();




router.get(/^\/($|index(\.html)?$)/, function(req, res) {
  res.render('index');
});


router.get(/^\/two(\.html)?$/, function(req, res) {
  res.render('two');
});

router.get(/^\/three(\.html)?$/, function(req, res) {
  res.redirect(301,'two');
});

router.all('/*splat', function(req, res) {
  res.status(404);
  if(res.accepts('html')){
    res.render('404');
  }else if(req.accepts('json')){
    res.json({error: "404 ¯\\_(ツ)\_/¯ Not Found"})  

  }else{
    res.type('txt').send("404 ¯\\_(ツ)\_/¯ Not Found")
  }

});

export default router;
