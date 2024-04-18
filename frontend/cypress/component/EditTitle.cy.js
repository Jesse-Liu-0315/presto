/* eslint-disable no-undef */
import React from 'react';
import EditTitle from '../../src/components/edit/editTitle';

describe('EditTitle Component Test', () => {
  it('should exist', () => {
    cy.mount(<EditTitle />);
    cy.get('button').contains('Modify Title');
    cy.get('h1').should('exist');
  });

  it('pop up modal', () => {
    cy.mount(<EditTitle />);
    cy.get('button').contains('Modify Title').click();
    cy.get('Modal').should('exist');
  });
});
