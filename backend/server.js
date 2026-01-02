const jsonServer = require('json-server')
const auth = require('json-server-auth')

const app = jsonServer.create()
const middlewares = jsonServer.defaults()

app.use(middlewares)
const router = jsonServer.router('db.json')

app.db = router.db

const rules = auth.rewriter({
  users: 640,
  listings: 664
});
app.use(rules)
app.use(auth)
app.use(router)
app.listen(3000, () => {
  console.log("Backend działa na porcie 3000.")
})