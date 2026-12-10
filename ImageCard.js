import { Component } from './Componets.js';
export class ImageCard extends Component {
    constructor(props) {
        super(props);
        this.state = { quantite: props.quantite ?? 0 };
    }
    template() {
    return `
                <div class="artcl" >
                <img src="${this.props.url}" alt="${this.props.titre}">
                <p>${this.props.titre}</p>
                <p>${this.props.prix} FCFA</p>
                <div class="AjoutRetrait">
                    <button type="button" data-action="bPlus">+</button>
                    <output class="nbrAjout">${this.state.quantite}</output>
                    <button type="button" data-action="bMoins">-</button>
                </div>
            </div>
        `
    ;
    }
    bindEvents(element) {
        // element.querySelector('[data-action="bPlus"]').addEventListener('click', 
        //     () => {
        //         this.setState(({ quantite }) => ({ quantite: quantite + 1 }));
        //         });
        // element.querySelector('[data-action="bMoins"]').addEventListener('click', 
        //     () => {
        //         if (this.state.quantite>0) {
        //             this.setState(({ count }) => ({ count: count - 1 }));
        //         }
        //     });

        element.addEventListener("click", (event) => {
            const target = event.target.closest("[data-action]");

            if (target.dataset.action === "bPlus") {
                this.setState(({ quantite }) => {quantite: quantite + 1;});
            } 
            else if (target.dataset.action === "bMoins" && this.state.quantite > 0) {
                this.setState(({ quantite }) => {quantite: quantite - 1;});
            }
        });
    }
}