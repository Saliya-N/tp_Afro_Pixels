import { Component } from './Component.js';

export class lignePanier extends Component {
    template() {
        return `
            <tr>
                <td> <img src="${this.props.url}" alt="${this.props.titre}"> </td>
                <td> ${this.props.titre} </td>
                <td>${this.props.quantite}</td>
                <td> ${this.props.prix * quantite} </td>
            </tr>
        `;
    }
}