import './base.styl';
import styles from './title.module.styl';
import inlineStyle from './override.styl?inline';

document.body.innerHTML = `<h1 id="title" class="${styles.title}">Stylus</h1>`;
window.inlineStyle = inlineStyle;
