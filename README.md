<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg">
  <img src="./assets/hero-light.svg" width="100%" alt="The editor is where humans and AI meet. A document that a person and a model edit together: the model streams a change, the person comments on it and then accepts or rejects it.">
</picture>

I am Mirone. I build editors.

For many years, my question was how to make a good editor.
Now my question is different:
**how do a person and a model work on the same document?**

## The loop

I build each step of this work as a part of the editor.

| Step | What occurs | Where I build it |
| :--- | :--- | :--- |
| **Stream** | The model writes into the document. You see the text while the model writes it. | [`@milkdown/plugin-streaming`](https://github.com/Milkdown/milkdown/tree/main/packages/plugins/plugin-streaming) |
| **Review** | The editor shows each change as a diff. You accept or reject each change. | [`@milkdown/plugin-diff`](https://github.com/Milkdown/milkdown/tree/main/packages/plugins/plugin-diff) |
| **Annotate** | You edit the plan of an agent and attach comments to it before you approve it. | [milkplan](https://github.com/Saul-Mirone/milkplan) |

Read more: [AI Editing in Milkdown](https://milkdown.dev/blog/ai-editing-in-milkdown).

## Projects

| Project | Description |
| :--- | :--- |
| [**Milkdown**](https://github.com/Milkdown/milkdown) | A plugin-driven WYSIWYG markdown editor framework. |
| [**milkplan**](https://github.com/Saul-Mirone/milkplan) | Review, edit and annotate Claude Code plans in a Milkdown editor. |
| [**ProseMirror Adapter**](https://github.com/Saul-Mirone/prosemirror-adapter) | Create ProseMirror node views with modern UI frameworks. |
| [**Milkdown for VS Code**](https://github.com/Milkdown/vscode) | Edit markdown in a WYSIWYG editor in VS Code. |

Earlier work:
[AFFiNE](https://github.com/toeverything/AFFiNE),
[Homura](https://github.com/Saul-Mirone/homura).

## Contact

- Blog: [mirone.me](https://mirone.me)
- E-mail: <Saul-Mirone@outlook.com>
- Twitter: [@mirone_saul](https://twitter.com/mirone_saul)
- Mastodon: [@mironesaul@mas.to](https://mas.to/@mironesaul)

I am open for ProseMirror and Milkdown consulting and contracts.

## Sponsors

<a href="https://github.com/sponsors/Saul-Mirone">
  <img src="./sponsors.svg" alt="Sponsors of Mirone">
</a>
