import React,{useState} from 'react'
import './resturant.css'
import Menu from './MenuApi'
import MenuCard from './MenuCard'
import Nevbar from './Nevbar'
 const uniqueList=[
  ...new Set(
    Menu.map((curElem)=>{
      return curElem.category;
    })
  ),
  "all",
]
console.log(uniqueList);

function Resturant() {
  const [MenuData, setMenuData]=useState(Menu);
  const [menuList, setMenuList]=useState(uniqueList);
  const filterItem=(category)=>{
    if(category==="all"){
      setMenuData(Menu);
      return;
    }
    const updatedList=Menu.filter((curElem)=>{
      return curElem.category===category;
    });
    setMenuData(updatedList);
  }
  return (
    <>
      <Nevbar filterItem={filterItem} menuList={menuList}/>
      <MenuCard MenuData={MenuData}/>
    </>
  )
}

export default Resturant
