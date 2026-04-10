const http = require('http')
const { stringify } = require('querystring')

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/menu') {
        res.writeHead(200, { 'content-Type': 'application/json' })
        res.end(JSON.stringify({ items: ['thali', 'biryani'] }))
    }
    else if (req.method === 'POST' && req.url === '/order') {
        let data = ''
        req.on('data', chunk => data += chunk)
        req.on('end', () => {
            const order = JSON.parsse(data)
            res.writeHead(200, { "Content-Type": "application" });
            req.end(JSON, stringify({
                status: 'received',
                order,
            }));
        })
    }
})