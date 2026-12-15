import { Hono } from 'hono'
import { sql } from 'bun'

const app = new Hono()

const layout = (body) => `
  <!DOCTYPE html>
  <html>
    <head>
      <title>Daily Sales Register</title>
    </head>
    <body>
      <h1>Daily Sales Register</h1>
      ${body}
    </body>
  </html>
`

app.get('/', (c) => c.html(layout('')))

export default app