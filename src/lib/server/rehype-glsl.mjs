import rehypeHighlight from "rehype-highlight";
import { common } from "lowlight";
import glsl from "highlight.js/lib/languages/glsl";

const rehypeGlsl = [rehypeHighlight, { languages: { ...common, glsl } }];

export default rehypeGlsl;
