# About

The code in this repo was written by following along with the HTMX course on youtube by the Traversy Media channel, link to [youtube video](https://www.youtube.com/watch?v=0UvA7zvwsmg) and [Github repo](https://github.com/bradtraversy/htmx-crash-course).

**After going through the video:** The video was well done and easy to follow along. This channel has many courses, I may look into some of them in the future. Going back to this course of HTMX, we developed seveal simple webapps that use HTMX highlighting the easy with which one can dynamically update the page with no client side JavaScript. Overall I think it was a good begginer level course.

# Commands used

I'm woeking on a Mac so I used `homebrew` to install node wtih
```
brew install node
```
That installed node with version
```
> node -v
v25.1.0
```
Generate `package.json` with
```
> npm init -y
Wrote to ...
htmx_crash_course_youtube/package.json:

{
  "name": "htmx_crash_course_youtube",
  "version": "1.0.0",
  "description": "The code in this repo was written by following along with the HTMX course on youtube by the Traversy Media channel, [link](https://www.youtube.com/watch?v=0UvA7zvwsmg).",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs"
}
```
Get dependencies we need. Dependecy 1 is `express`
```
> npm i express

added 68 packages, and audited 69 packages in 2s

16 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```
Dependency 2 is `nodemon`, for continuous reload,
```
> npm i -D nodemon

added 27 packages, and audited 96 packages in 4s

20 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```