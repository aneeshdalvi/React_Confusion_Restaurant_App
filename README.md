# React_Confusion_Restaurant_App

This is a full React Based Single-Page Restaurant application which uses JavaScript ES6 and is served on a json-server. It accesses and posts data from/to the server and has functionalities like posting comments on food items, submiting feedback on a food item, shows menu for all food items served etc. It dynamically changes UI on a single page to get an effect of a full working website. It uses Redux architecture to store/update the states for all the data objects.     

![Node Library](https://camo.githubusercontent.com/e20aa9925fa7a5e6060ca770214787d225506898/68747470733a2f2f696d672e736869656c64732e696f2f62616467652f6e6f64652d76362e31312e302d677265656e2e737667)
![npm Library](https://camo.githubusercontent.com/674f1825cce6aacd8abe787a91e73ed0332fe953/68747470733a2f2f696d672e736869656c64732e696f2f62616467652f6e706d2d76362e342e312d7265642e737667)
![React Library](https://camo.githubusercontent.com/fba74f1c435b813c80b594c11db50e28cdeeed2c/68747470733a2f2f696d672e736869656c64732e696f2f62616467652f72656163742d7631362e352e322d626c75652e737667)

Libraries/Components used for this app - 
1. Reactstrap
2. React Thunk
3. React Redux
4. Json-server
5. Promises (fetch)
6. React Animations

## Running the app

Use Node 18 or newer, then install dependencies and start the Vite dev server:

```
npm install
npm start
```

The app is served at `http://localhost:3000`. Production builds are written to `build/` with `npm run build`.

## Running the backend

Start the API from the `json-server` folder with the request guard, using json-server 0.17 (version 1 has no `--middlewares` option):

```
npx json-server@0.17.4 --watch db.json -p 3001 --middlewares ./guard.js
```

The guard allows reading the menu data and submitting comments and feedback. It refuses reading feedback, editing and deleting. It is not authentication, so do not use this as a production backend.
