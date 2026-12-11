import { Component } from './Component.js';
import { ImageCard } from './ImageCard.js';
export class imageCardList extends Component {
    constructor(props) {
        super(props);
        this.Articles = new Map();   
    }
        template() {
        return `<section id="articlesDispo"></section>`;
    }
    mountChildren(element) {
        const slot = element
        const { images } = this.props;

        // 1. Démonter les enfants dont l'image n'est plus dans la liste
        const ids = new Set(images.map((image) => image.id));
        for (const [id, article] of this.Articles) {
            if (!ids.has(id)) {
                this.unmountChild(article);
                this.Articles.delete(id);
            }
        }
        // 2. Réutiliser ou créer les autres
        for (const image of images) {
            let article = this.Articles.get(image.id);
            if (article) {
                article.props = image;                 
            } 
            else {
                article = new ImageCard(image);        
                this.Articles.set(image.id, article);
            }
            this.mountChild(article, slot);
        }
    }
}