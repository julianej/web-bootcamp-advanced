
# web-nest-js-typeorm

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

To type check:

```bash
bun check
```

Run `bun fmt` to format the code.
This project was created using `bun init` in bun v1.4.4.
[Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

Task01:

```bash
Reject Invalid Threads and Comments
Cyber Chat stores whatever a client sends. A thread without a title lands in the database, 
and a client that sends the id of an existing thread overwrites that thread, author included. 
Every request body gets rules, and requests that break them never reach the database.

Done when
POST /threads with { "title": "", "author": "ada", "body": "Hi" }
answers with 400 and the message title should not be empty.
```

<img width="2560" height="1002" alt="Bildschirmfoto 2026-11-28 um 11 14 45" src="https://github.com/user-attachments/assets/8984ab16-5102-4f6d-9b3f-06a8ab9de2b1" />


Task02

```bash
Edit a Thread
Typos happen. Authors want to fix the title or the text of a thread without deleting it,
and a change follows the same rules as a new thread. The author of a thread never changes.
If your Cyber Chat can edit threads already, rebuild the route with these rules.

Done when
After PATCH /threads/<id> with { "title": "Fixed" },
GET /threads/<id> shows the new title and the old body.
```

<img width="2548" height="964" alt="Bildschirmfoto 2026-11-28 um 13 05 01" src="https://github.com/user-attachments/assets/9c674c9f-6c19-439f-afc0-1eb9187d5ff0" />


Task03

```bash
Answer with Public Fields Only
Moderators are going to keep an internal note on threads, 
for example why they watch a discussion. The note must never reach the API, 
but right now every column of a thread goes straight into the JSON.
The responses get a fixed shape that new columns cannot change.
The new column of the Thread entity:

@Column({ type: "text", nullable: true })
moderationNote: string | null;

needs migration/598798ß0.ts
```

<img width="2554" height="1126" alt="Bildschirmfoto 2026-11-28 um 16 13 39" src="https://github.com/user-attachments/assets/7fcd4cb8-4b62-4300-98a3-a7fc3f31fde2" />


Task04
```bash
Status Codes That Tell the Truth
Developers who build clients for Cyber Chat read the status codes, not the bodies. 
Deleting a thread answers with 200 and an empty body, and a mistyped ID in a URL answers with 404,
as if the thread had been deleted. Both mislead their code.

Done when
DELETE /threads/<id> answers with 204 and an empty body,
and GET /threads/abc answers with 400.

Before	              After
findOneBy({ id })     >> findOne({ where, relations })
Only thread columns	 >> Thread + comments
comments missing	  >> comments loaded
TypeScript error	  >> Correct response structure

```

<img width="2856" height="1522" alt="Bildschirmfoto 2026-11-28 um 18 13 45" src="https://github.com/user-attachments/assets/49617796-80e7-4dd8-a299-65fe407285e0" />
<img width="2840" height="1528" alt="Bildschirmfoto 2026-11-28 um 18 29 35" src="https://github.com/user-attachments/assets/718af2c7-962a-460f-9efa-8fdcd3e84660" />
<img width="2826" height="1524" alt="Bildschirmfoto 2026-11-28 um 18 47 42" src="https://github.com/user-attachments/assets/9f2bb491-a2c9-44b8-9f22-640270d10878" />

Task05
```bash
Bonus: Threads Since a Date
Regular visitors only want to read what is new since their last visit.

Done when
GET /threads?since=2099-01-01 returns an empty array,
and GET /threads?since=yesterday answers with 400.
```

<img width="2848" height="1532" alt="Bildschirmfoto 2026-11-29 um 12 27 25" src="https://github.com/user-attachments/assets/87024963-347d-4a1a-87d0-3b6672cc5a92" />


Test with Bruno:

```bash
web-nest-js-typeorm/
├── bruno/
│   ├── bruno.json
│   ├── environments/
│   │   └── local.bru
│   ├── threads/
│   │   ├── get-threads.bru
│   │   ├── get-thread.bru
│   │   ├── create-thread.bru
│   │   ├── update-thread.bru
│   │   ├── delete-thread.bru
│   │   └── create-comment.bru
│   └── authors/
│       └── get-authors.bru
├── src/
├── package.json
└── ...
```

Add your API requests

```bash
Create these requests in Bruno. Use your existing API routes:
Request	Method	Endpoint	Expected
Get all threads	GET	/threads	200
Get one thread	GET	/threads/{{threadId}}	200
Create thread	POST	/threads	201
Create comment	POST	/threads/{{threadId}}/comments	201
Update thread	PATCH	/threads/{{threadId}}	200
Delete thread	DELETE	/threads/{{threadId}}	200 or 204, depending on your implementation
Get authors	GET	/authors	200
Invalid thread	POST	/threads	400
```

<img width="2554" height="1064" alt="Bildschirmfoto 2026-11-28 um 11 30 41" src="https://github.com/user-attachments/assets/10c845f9-e757-4d8e-bd1c-caa110cd88a5" />


Authentification Access Token

```bash
Log in as ada, paste the token into the debugger at jwt.io,
and show sub, username, and exp. Then log in with a wrong password: 401.
```

<img width="2842" height="1540" alt="Bildschirmfoto 2026-11-30 um 13 11 28" src="https://github.com/user-attachments/assets/c82605fe-5a9f-470c-adc1-6a74502bf15e" />


Understand the target behavior

<img width="1540" height="1038" alt="Bildschirmfoto 2026-11-30 um 13 24 34" src="https://github.com/user-attachments/assets/e1503c9a-3ab9-49ca-b799-1542b05cf5b1" />


Unauthorized Author
<img width="2838" height="1528" alt="Bildschirmfoto 2026-11-30 um 14 24 29" src="https://github.com/user-attachments/assets/ee22628d-d56e-476e-818d-4ea3cecb6e86" />

Authorized Author
<img width="2848" height="1546" alt="Bildschirmfoto 2026-11-30 um 15 48 50" src="https://github.com/user-attachments/assets/1f217ee9-d655-4ddb-bd4d-d3ef4231b31e" />

Authorized Author / Me with (ada token)
```bash
You need to generate a new token,
or delete ada from sql light
```

<img width="2838" height="1528" alt="Bildschirmfoto 2026-11-30 um 17 54 58" src="https://github.com/user-attachments/assets/636bc8cb-1789-453b-8deb-aeacf49efd0c" />

