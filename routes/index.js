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

router.get('/*splat', function(req, res) {
  res.status(404).render('404');
});

export default router;
