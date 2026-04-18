const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to verify the time of the request
const workingHoursMiddleware = (req, res, next) => {
    // Note: This uses standard local time.
    const date = new Date();
    const day = date.getDay();
    const hour = date.getHours();

    // Monday (1) to Friday (5), from 9 to 17
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next();
    } else {
        res.status(403).render('out-of-hours', {
            title: 'Out of Office'
        });
    }
};

app.use(workingHoursMiddleware);

// Routes
app.get('/', (req, res) => {
    res.render('home', { title: 'Home', currentPath: '/' });
});

app.get('/services', (req, res) => {
    res.render('services', { title: 'Our Services', currentPath: '/services' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us', currentPath: '/contact' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
