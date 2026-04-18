{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const express = require("express");\
const fs = require("fs");\
const app = express();\
const PORT = 3000;\
\
app.use(express.json());\
app.use(express.static("public"));\
\
const DB_FILE = "data.json";\
\
// Load data\
function getData() \{\
  return JSON.parse(fs.readFileSync(DB_FILE));\
\}\
\
// Save data\
function saveData(data) \{\
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));\
\}\
\
// Submit support\
app.post("/support", (req, res) => \{\
  const \{ name, ref \} = req.body;\
  let data = getData();\
\
  const id = Date.now().toString();\
\
  data.users.push(\{\
    id,\
    name,\
    referrals: 0\
  \});\
\
  // handle referral\
  if (ref) \{\
    const refUser = data.users.find(u => u.id === ref);\
    if (refUser) refUser.referrals++;\
  \}\
\
  data.count++;\
  saveData(data);\
\
  res.json(\{ id, count: data.count \});\
\});\
\
// leaderboard\
app.get("/leaderboard", (req, res) => \{\
  let data = getData();\
\
  const sorted = data.users.sort((a, b) => b.referrals - a.referrals);\
  res.json(sorted.slice(0, 10));\
\});\
\
app.listen(PORT, () => console.log(`Running on $\{PORT\}`));}