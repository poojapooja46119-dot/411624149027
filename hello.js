fetch("https://jsonplaceholder.typicode.com/posts/3",
{
    method: 'POST',
    header: {
        'constent-Type': 'application/json'
    },
    body:JSON.stringify({
        title: 'My Post',
        body: 'Learing fetch',
        userId: 1
    })
}
)
.then(Response => Response.json())
.then(data => console.log(data))