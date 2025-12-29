const jsonServer = require('json-server')
const auth = require('json-server-auth')

const app = jsonServer.create()
const router = jsonServer.router('db.json')

app.db = router.db

const rules = auth.rewriter({
  users: 600,
  pets: 644,
  ads: 644
});
app.use(rules)
app.use(auth)
app.use(router)
app.listen(3000, () => {
  console.log("Backend działa na porcie 3000.")
})