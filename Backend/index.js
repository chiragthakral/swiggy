import express from 'express'
import cors from 'cors'

const app = express();
app.use(express.json());
app.use(cors());
let data = {
    "restaurent": [
        {
            id: 1, name: "Burger", img: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        },
        {
            id: 2, name: "Pizza", img: "https://cdn-icons-png.flaticon.com/512/3132/3132693.png","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        },
        {
            id: 3, name: "North Indian", img: "https://th.bing.com/th/id/OIP.sUBc1nK2MSSwFHVGI5A_egHaE7?w=225&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        },
        {
            id: 4, name: "Cake", img: "https://cdn-icons-png.flaticon.com/512/992/992754.png","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        },
        {
            id: 5, name: "Rolls", img: "https://cdn-icons-png.flaticon.com/512/5787/5787016.png","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        },
        {
            id: 6, name: "Biryani", img: "https://th.bing.com/th/id/OIP.Mnqb_knk9VbfEkoHzLFomQHaE8?w=244&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        },
        {
            id: 7, name: "Pav Bhaji", img: "https://th.bing.com/th?q=Pav+Bhaji+Side+View+HD+Image&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.5&pid=InlineBlock&rm=3&ucfimg=1&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        },
        {
            id: 8, name: "Pasta", img: "https://th.bing.com/th/id/OIP.mHiENckgsO5JOnVmfBfffQHaEM?w=306&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        },
        {
            id: 9, name: "Kebab", img: "https://th.bing.com/th/id/OIP.cYylNcbYWhnc_Ajz4zVAzQHaIY?w=160&h=181&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        },
        {
            id: 10, name: "Ice Cream", img: "https://cdn-icons-png.flaticon.com/512/938/938063.png","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        },
        {
            id: 11, name: "Shawarma", img: "https://cdn-icons-png.flaticon.com/512/5787/5787100.png","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        },
        {
            id: 12, name: "Dosa", img: "https://static.vecteezy.com/system/resources/previews/022/944/869/large_2x/masala-dosa-with-sambhar-illustration-indian-food-free-png.png","description": "Cheesy and delicious fast food.", "advantages": [
                "Quick to eat",
                "Tasty",
                "Affordable"
            ],
            "disadvantages": [
                "High calories",
                "Not healthy daily"
            ]
        }
    ]

}

// product api 
app.get('/', (req, res) => {
    res.json(data);
})

app.listen(3000, () => console.log("serve is running on 3000 port"));

