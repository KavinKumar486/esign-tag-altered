import router from '@adonisjs/core/services/router'
import Base64Controller from '#controllers/base64_controller'
import { middleware } from '#start/kernel'

router.get('/', async () => {
  return { hello: 'world' }
})

router
  .group(() => {
    router.post('/generatebase64', [Base64Controller, 'generatebase64'])
  })
  .use(middleware.auth())
