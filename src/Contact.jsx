import React from 'react'
import { NavLink, Outlet } from 'react-router'

function Contact() {
  return (
    <>
      <h1>Contact</h1>
      <NavLink to={"phone"}>Phone</NavLink>
      <NavLink to={"email"}>Email</NavLink>
      <Outlet/>
    </>
  )
}

export default Contact