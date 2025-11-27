import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { FaHome } from "react-icons/fa";
import { MdTopic } from "react-icons/md";

export const myNavBar = () => {
  return (
    <div>
      <Navbar    bg="dark" data-bs-theme="dark">
        <Container>
          <div>
            <FaHome />
            <MdTopic />
          </div>
        </Container>
      </Navbar>
    </div>
  )
}