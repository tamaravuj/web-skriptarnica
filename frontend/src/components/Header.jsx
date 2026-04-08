import React from 'react'
import {Navbar, Container, Nav, NavbarCollapse} from 'react-bootstrap'
import {FaShoppingCart, FaUser} from 'react-icons/fa'
import logo from '../assets/logo.png'
const Header = () =>{
    return (
        <header>
            <Navbar bg= "primary" variant="dark" expand= "md" collapseOnSelect>
                <Container> 
                   <Navbar.Brand href="/">FTN Skriptarnica</Navbar.Brand>
                   <img src='{logo} alt="FTN Skriptarnica Logo' width="30" height="30" className='id-inline-block align-top me-2'>
                   </img>
                   <span className='fw-bold'>Skriptarnica </span>
                   Fakulteta tehnickih nauka u Novom Sadu
                   <Navbar.Toggle aria-controls='basic-bavbar-nav'/>
                   <Navbar.Collapse id='basic-navbar-nav'>
                   <Nav className='ms-auto'> 
                        <Nav.Link href='/cart'>
                        <FaShoppingCart/> Korpa
                        </Nav.Link>
                        <Nav.Link href='/login'>
                        <FaUser/> Prijava
                        </Nav.Link>
                   </Nav>
                   </Navbar.Collapse>
                </Container> 
            </Navbar>
        </header>
    )
}
export default Header