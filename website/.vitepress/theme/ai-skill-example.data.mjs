import { createMarkdownRenderer } from 'vitepress';

// Both versions of every example were compiled and tested in a scratch org.
// Do the same when you change them.
const examples = [
    {
        library: 'Apex Consts',
        repo: 'apex-consts',
        prompt: 'Turn hot prospects into direct customers.',
        skill: 'apex-consts',
        before: {
            thought: 'I compare the fields with the picklist values and write them as text.',
            code: `for (Account customer : accounts) {
    if (
        customer.Type == 'Prospect' &&
        customer.Rating == 'Hot'
    ) {
        customer.Type = 'Customer - Direct';
    }
}`
        },
        after: {
            thought: 'The project keeps picklist values in Consts. I use those instead of text.',
            code: `for (Account customer : accounts) {
    if (
        customer.Type == Consts.ACCOUNT.TYPE.PROSPECT &&
        customer.Rating == Consts.ACCOUNT.RATING.HOT
    ) {
        customer.Type = Consts.ACCOUNT.TYPE.CUSTOMER_DIRECT;
    }
}`
        }
    }
];

export default {
    async load() {
        const md = await createMarkdownRenderer(process.cwd());
        const render = ({ thought, code }) => ({
            thought,
            lines: code.split('\n').length,
            html: md.render('```apex:no-line-numbers\n' + code + '\n```')
        });

        return {
            title: 'Your AI agent can use Apex Consts',
            intro: 'Add the free skill, and Claude Code, Cursor, Codex or GitHub Copilot knows the library.',
            installLink: '/ai-skills#install',
            examples: examples.map(example => ({
                ...example,
                before: render(example.before),
                after: render(example.after)
            }))
        };
    }
};
