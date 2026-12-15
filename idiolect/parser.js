const substitutions = [
    "^{", "^}", "_{", "_}", "^*", "^#", "^mu", "^f", "^<", "^.", "","","","","","",
    "->", "-^", "<-", "-v", "=>", "=^", "<=", "=v", "~>", "~^", "<~", "~v", "~~>", "~~^", "<~~", "~~v",
    "..>", "..^", "<..", "..v", "-->", "--^", "<--", "--v", "->|", "-^|", "|<-", "-v|", "-x>", "-x^", "<x-", "-xv",
    "-v]", "-^]", "[v-", "[^-", "<>", "^v", "(>)", "inf>", "-*", "=*", "<->", "|->", "<<", ">>", "|x", "x*",
    "-,>", "-,^", "<,-", "-,v", "-,*>", "", "<*,-", "", "-,#>", "", "<#,-", "", "","","","",
    "\\>", "\\:>", "\\|>", "\\.>", "|>", "|:>", "||>", "|.>", "|v", "|:v", "||v", "|.v", "i>", "i:>", "i|>", "i.>",
    "|_", "|-", "._", ".-", "__", "`{", "`}", "<----", "<r", "t>>", "","","","","","",
    ".mu", ".f", ".2", "..", ":f", "-?", ".i", "","","","","","","","","",
    "o/", "4t", "4f", "4?", "|||", "","","","","","","","","","","",
    "%%", "%z", "","","","","","","","","","","","","","",
    "?^", "?-^", "?v", "?-v", "?x", "?-x"
]
const shortcuts = {
    "=/": "≠",
    "<_": "≤",
    ">_": "≥"
}
const ta = document.getElementById("ta");
const to = document.getElementById("to");
function parsey() {
    const value = ta.value;
    let i = 0;
    let instring = false;
    let elem = to;
    to.innerHTML = "";
    while (i < value.length) {
        const portion = instring ? value.slice(i, i+1) : value.slice(i).match(/^[^ \n]+/)?.[0];
        const wsportion = value.slice(i).match(/^ +/)?.[0];
        if (value.slice(i, i+1) == "\n") {
            elem.append(document.createElement("br"));
            i = i + 1;
        } else if (value.slice(i, i+2) == "`}" && instring) {
            elem.append("\u{EB66}");
            instring = false
            i = i + 2;
        } else if (instring) {
            elem.append(portion);
            i = i + portion.length;
        } else if (value.slice(i, i+2) == "`{") {
            elem.append("\u{EB65}");
            instring = true
            i = i + 2;
        } else if (portion == "^{") {
            const sup = document.createElement("sup");
            elem.append(sup);
            elem = sup;
            i = i + 2;
        } else if (portion == "^}" && elem.tagName == "SUP") {
            elem = elem.parentElement;
            i = i + 2;
        } else if (portion == "_{") {
            const sub = document.createElement("sub");
            elem.append(sub);
            elem = sub;
            i = i + 2;
        } else if (portion == "_}" && elem.tagName == "SUB") {
            elem = elem.parentElement;
            i = i + 2;
        } else if (substitutions.indexOf(portion) !== -1) {
            elem.append(String.fromCharCode(substitutions.indexOf(portion) + 0xEB00));
            i = i + portion.length;
        } else if (shortcuts[portion]) {
            elem.append(shortcuts[portion]);
            i = i + portion.length;
        } else if (wsportion) {
            i = i + wsportion.length;
        } else {
            elem.append(portion);
            i = i + (portion || " ").length;
        }
    }
    to.normalize();
}
ta.addEventListener("input", parsey);
parsey();