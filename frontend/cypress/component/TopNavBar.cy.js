/* eslint-disable no-undef */
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import TopNavBar from '../../src/components/navigation/topNavBar';

describe('Counter Component Test', () => {
  it('should exist', () => {
    cy.mount(<BrowserRouter><TopNavBar /></BrowserRouter>);
    cy.get('div').should('exist');
    cy.get('button').contains('Logout');
    cy.get('button').contains('New Slide');
  });
  it('pop up modal', () => {
    cy.mount(<BrowserRouter><TopNavBar /></BrowserRouter>);
    cy.get('button').contains('New Slide').click();
    cy.get('button').contains('Cancel')
    cy.get('button').contains('OK')
    cy.get('input').should('exist');
  });
})
