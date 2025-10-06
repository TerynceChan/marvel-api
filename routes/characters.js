//import express and express router as shown in lecture code and worked in previous labs.  Import your data functions from /data/characters.js that you will call in your routes below

import express from 'express'
import helper from "../helpers.js"
import { searchCharactersByName, getCharacterById} from "../data/characters.js"


const router = express.Router()

router.route('/').get(async (req, res) => {
  //code here for GET will render the home handlebars file
  res.render('home', { title: "Marvel Universe Character Search" } )
});

router.route('/searchmarveluniverse').post(async (req, res) => {
  //code here for POST this is where your form will be submitting searchCharacterByName and then call your data function passing in the searchCharacterByName and then rendering the search results of up to 15 characters.
  let searchName = req.body.searchByCharactersName

  let noResult = false

  if(!searchName || searchName.trim() === ''){
    return res.status(400).render('error', { title: "Error", errorMessage: 'Error: Invalid search, search cannot be just spaces or empty.'})
  }

  searchName = searchName.trim()

  try{
    const characters = await searchCharactersByName(searchName)

    if(characters.length === 0){
      noResult = true 
      res.render('characterSearchResults', { characters, searchName, noResult, title: "Characters Found" })
    }else{
      res.render('characterSearchResults', { characters, searchName, title: "Characters Found" })
    }
    
  }catch(e){
    return res.status(400).render('error', { title: "Error", errorMessage: e})
  }

});

router.route('/character/:id').get(async (req, res) => {
  //code here for GET a single character

  try{
    const characterId = req.params.id
    const character = await getCharacterById(characterId)
    if(!character){
      return res.status(404).render('error', {title: "Error", errorMessage: 'Error: Character not found'})
    }
    res.render('characterById', { character, title: character.name })
  }catch(e){
    return res.status(404).render('error', {title: "Error", errorMessage: e})
  }

});

export default router
