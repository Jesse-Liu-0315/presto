/* eslint-disable no-undef */
import React from 'react';
import EditContent from '../../src/components/edit/editContent';

describe('TopNavBar Component Test', () => {
  it('should exist', () => {
    cy.mount(<EditContent />);
    cy.get('button').contains('New Slide');
  })

  it('pop up modal', () => {
    cy.mount(<EditContent />);
    cy.get('message').contains('Invaild token');
  })
})
