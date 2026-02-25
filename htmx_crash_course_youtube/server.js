import express from 'express';

const app = express();

// Set static folder
app.use(express.static('public'));
// Parse URL-encoded bodies (as sent by HTML forms)
app.use(express.urlencoded({ extended: true}));
// Parse JSON bodies (as sent by API clients)
app.use(express.json());

// Handle GET request to fetch users
app.get('/users', (req, res) => {
    const users = [
        {id: 1, name: 'John Doe'},
        {id: 2, name: 'Bob Williams'},
        {id: 3, name: 'Shannon Jackson'}
    ]
    res.send(`
        <h1 class="text-2xl font-bold my-4">User</h1>
        <ul>
            ${users.map((user) => `<li>${user.name}</li>`).join('')}
        </ul>
    `)
})

app.get('/userFromPlaceHolder', async (req, res) => {

    setTimeout(async () => {
        const limit = +req.query.limit || 10;

        const response = await fetch(`https://jsonplaceholder.typicode.com/users?_limit=${limit}`);
        const users = await response.json();
    
        res.send(`
            <h1 class="text-2xl font-bold my-4">User</h1>
            <ul>
                ${users.map((user) => `<li>${user.name}</li>`).join('')}
            </ul>
        `)
    }, 2000)
})

// Handel POST request for temp cnversion
app.post('/convert', (req, res) => {
    setTimeout(() => {
        const fahrenheit = parseFloat(req.body.fahrenheit);
        const celsius = (fahrenheit - 32) * 5/9;

        res.send(`
            <p>
                ${fahrenheit} degrees Fahrenheit is equal to ${celsius.toFixed(2)} degrees Celsius
            </p>
        `)
    }, 2000)
});

let counter = 0;
// Handel Get request for polling example
app.get('/poll', (req, res) => {
    counter++;

    const data = {value : counter};

    res.json(data);
});

let currentTemperature = 20;
// Handle GET request for weather
app.get('/get-temperature', (req, res) => {
    currentTemperature += Math.random()*2-1;
    res.send(currentTemperature.toFixed(1) + 'C');
})

const contacts = [
    {name : 'John Doe', email: 'john@example.com'},
    {name : 'Bob Williams', email: 'bob@example.com'},
    {name : 'Shannon Jackson', email: 'shannon@example.com'},
    {name: 'Alice Smith', email: 'alice@example.com'},
    {name: 'Bob Johnson', email: 'bob@example.com'},
    {name: 'Charlie Brown', email: 'charlie@example.com'},
    {name: 'David Lee', email: 'david@example.com'}
];

// Handel POST request for contacts search
app.post('/search', (req, res) => {
    const searchTerm = req.body.search.toLowerCase();

    if (!searchTerm) {
        return res.send('<tr></tr>');
    }

    const searchResults = contacts.filter(contact => {
        const name = contact.name.toLowerCase();
        const email = contact.email.toLowerCase();

        return name.includes(searchTerm) || email.includes(searchTerm);
    });

    setTimeout(() => {
        const searchResultHtml = searchResults.map(contact => `
            <tr>
                <td><dix class="my-4 p-2">${contact.name}</div></td>
                <td><dix class="my-4 p-2">${contact.email}</div></td>
            </tr> 
        `).join('');

        res.send(searchResultHtml);
    }, 1000);
});

// Handel POST request for contacts search from json placeholder
app.post('/search/api', async (req, res) => {
    const searchTerm = req.body.search.toLowerCase();

    if (!searchTerm) {
        return res.send('<tr></tr>');
    }

    const response = await fetch(`https://jsonplaceholder.typicode.com/users`);
    const contacts = await response.json();

    const searchResults = contacts.filter(contact => {
        const name = contact.name.toLowerCase();
        const email = contact.email.toLowerCase();

        return name.includes(searchTerm) || email.includes(searchTerm);
    });

    setTimeout(() => {
        const searchResultHtml = searchResults.map(contact => `
            <tr>
                <td><dix class="my-4 p-2">${contact.name}</div></td>
                <td><dix class="my-4 p-2">${contact.email}</div></td>
            </tr> 
        `).join('');

        res.send(searchResultHtml);
    }, 0);
});

// Handle POST request for email validation
app.post('/contact/email', (req, res) => {
    const submittedEmail = req.body.email;
    const emailRegex = /^[A-Za-z0-9._%-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/;

    const isValid = {
        message : 'That email is valid',
        class : 'text-green-700'
    };

    const isInvalid = {
        message : 'That email is invalid',
        class : 'text-red-700'
    };

    if (!emailRegex.test(submittedEmail)) {
        return res.send(`
            <div class="mb-4" hx-target="this" hx-swap="outerHTML">
                <label class="block text-gray-700 text-sm font-bold mb-2" for="email"
                >Email Address</label
                >
                <input
                name="email"
                hx-post="/contact/email"
                class="border rounded-lg py-2 px-3 w-full focus:outline-none focus:border-blue-500"
                type="email"
                id="email"
                value="${submittedEmail}"
                required
                />
                <div class="${isInvalid.class}">${isInvalid.message}</div>
            </div>
        `)
    }
    else {
        return res.send(`
            <div class="mb-4" hx-target="this" hx-swap="outerHTML">
                <label class="block text-gray-700 text-sm font-bold mb-2" for="email"
                >Email Address</label
                >
                <input
                name="email"
                hx-post="/contact/email"
                class="border rounded-lg py-2 px-3 w-full focus:outline-none focus:border-blue-500"
                type="email"
                id="email"
                value="${submittedEmail}"
                required
                />
                <div class="${isValid.class}">${isValid.message}</div>
            </div>
        `)
    }
});

// Start the server
app.listen(3000, () => {
    console.log('Server listening on port 3000');
});
