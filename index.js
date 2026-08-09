require('dotenv').config()
const express=require('express')

const app=express()

const port=3000

const githubdata={
  "login": "avanishvishwakarma",
  "id": 11613311,
  "node_id": "MDQ6VXNlcjExNjEzMzEx",
  "avatar_url": "https://githubusercontent.com",
  "gravatar_id": "",
  "url": "https://api.github.com/users/hiteshchoudhary",
  "html_url": "https://github.com/hiteshchoudhary",
  "followers_url": "https://github.com",
  "following_url": "https://github.com{/other_user}",
  "gists_url": "https://github.com{/gist_id}",
  "starred_url": "https://github.com{/owner}{/repo}",
  "subscriptions_url": "https://github.com",
  "organizations_url": "https://github.com",
  "repos_url": "https://github.com",
  "events_url": "https://github.com{/privacy}",
  "received_events_url": "https://github.com",
  "type": "User",
  "site_admin": false,
  "name": "Hitesh Choudhary",
  "company": "Chai aur Code",
  "blog": "https://youtube.com",
  "location": "India",
  "email": null,
  "hireable": null,
  "bio": "I make coding videos on youtube and for courses.",
  "twitter_username": "hiteshdotcom",
  "public_repos": 90, 
  "public_gists": 3,
  "followers": 59800, 
  "following": 0,
  "created_at": "2015-03-23T11:03:32Z",
  "updated_at": "2026-02-05T08:14:22Z"
}


app.get('/',(req,res)=>{
    res.send("<h1>Hello welcome To Home page </h1>")
})

app.get('/home',(req,res)=>{
    res.send("<h2>This home side</h2>")
})

app.get('/avanish',(req,res)=>{
res.json(githubdata)
res.send("<h1>Enjoy  your Day bro</h1>")
})

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port no ${port}`);
    
})