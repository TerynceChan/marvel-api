//import axios, md5

import axios from "axios"
import md5 from "blueimp-md5"
import helper from "../helpers.js"

const publickey = '1c8b9d7cc609a74409bfbcde5a81e04c'
const privatekey = 'a993d42b63b7fa67e63d9908ab2d36948acca0ea'
const ts = new Date().getTime()
const stringToHash = ts + privatekey + publickey
const hash = md5(stringToHash)
const baseUrl = 'https://gateway.marvel.com:443/v1/public/characters'

export const searchCharactersByName = async (name) => {
  //Function to search the api and return up to 15 characters matching the name param

  name = helper.checkString(name, "name")
  const url = `${baseUrl}?nameStartsWith=${name}&ts=${ts}&apikey=${publickey}&hash=${hash}&limit=20`

  try{
    const { data } = await axios.get(url)
    return data.data.results
  }catch(e){
    throw("Error: Character not found")
  }

};

export const getCharacterById = async (id) => {
  //Function to fetch a character from the api matching the id
  
  id = helper.checkId(id, "id")
  const url = `${baseUrl}/${id}?ts=${ts}&apikey=${publickey}&hash=${hash}`

  try{
    const { data } = await axios.get(url)
    return data.data.results[0]
  }catch(e){
    throw("Error: Character not found")
  }

};
