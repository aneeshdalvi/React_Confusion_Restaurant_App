// json-server middleware: allow only the requests the app itself makes.
// Run from this folder: json-server --watch db.json -p 3001 --middlewares ./guard.js

const APP_ORIGINS = [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:3001'
];
const READABLE = /^\/(dishes|comments|promotions|leaders)(\/\d+)?\/?$/;
const SUBMITTABLE = /^\/(comments|feedback)\/?$/;

module.exports = (req, res, next) => {
    const { origin } = req.headers;
    const isAllowed =
        (!origin || APP_ORIGINS.includes(origin)) &&
        !req.headers['x-http-method-override'] &&
        req.query.callback === undefined &&
        req.query._method === undefined &&
        req.query._embed === undefined &&
        req.query._expand === undefined &&
        ((['GET', 'HEAD', 'OPTIONS'].includes(req.method) && READABLE.test(req.path)) ||
         (req.method === 'OPTIONS' && SUBMITTABLE.test(req.path)) ||
         (req.method === 'POST' && SUBMITTABLE.test(req.path)));

    if (isAllowed)
        next();
    else
        res.status(403).json({ error: 'Forbidden' });
};
