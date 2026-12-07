import {useState} from 'react';
import {Navigation} from './navigation.js';
export default function NavigationProvider({children}){const [page,setPage]=useState('home');function go(key){setPage(key);window.scrollTo(0,0)}return <Navigation.Provider value={{page,go}}>{children}</Navigation.Provider>}
