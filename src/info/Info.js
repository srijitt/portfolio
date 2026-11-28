import self from "../img/self.jpeg"
import qforge from "../img/qforge.png"
import iema from "../img/iema.png"
import smart from "../img/switch.png"
import mock4 from "../img/mock4.png"
import mock5 from "../img/mock5.png"


export let colors = ["rgb(222, 156, 255)", "rgb(212, 126, 255)"];

export let singlePage = false;



export const info = {
    firstName: "Srijit",
    lastName: "Chakraborty",
    initials: "sc", // the example uses first and last, but feel free to use three or more if you like.
    position: "a Software Engineer",
    selfPortrait: self, // don't change this unless you want to name your self-portrait in the "img" folder something else!
    gradient: `-webkit-linear-gradient(135deg, ${colors})`, // don't change this either
    baseColor: colors[0],
    miniBio: [
        {
            emoji: '🌎',
            text: 'based out of India'
        },
        {
            emoji: "💼",
            text: "engineering@infosys; previously was at ibm"
        },
        {
            emoji: '☕',
            text: 'keywords: software, agents, mcp, microservices, databases, cloud, system design'
        },
        {
            emoji: "📧",
            text: "srijit.chakraborty154@gmail.com"
        }
    ],
    socials: [
        {
            link: "https://instagram.com/srijitt_",
            icon: 'fa fa-instagram',
            label: 'instagram'
        },
        {
            link: "https://github.com/srijitt",
            icon: "fa fa-github",
            label: 'github'
        },
        {
            link: "https://linkedin.com/srijit-chakraborty-154/",
            icon: "fa fa-linkedin",
            label: 'linkedin'
        }

    ],
    bio: "Hey! I'm Srijit - am a polyglot, with a strength in the ability to learn quickly, helps me sustain in different agile and scrum environments, a software engineer who loves building and studying production systems. I've shipped real projects, solved challenges within teams, and I'm always up for a new challenge (or a good meme).",
    skills:
        {
            proficientWith: ['agile', 'react', 'springboot', 'git', 'github', 'kafka', 'express', 'databases', 'liquibase', 'prompt engineering'],
            exposedTo: ['nodejs', 'python', 'java', 'aws', 'mongodb', 'mysql', 'postgresql', 'docker', 'kubernetes', 'redis', 'rabbitmq', 'cassandra', 'elasticsearch']
        }
    ,
    hobbies: [
        {
            label: 'reading',
            emoji: '📖'
        },
        {
            label: 'music',
            emoji: '🎸'
        },
        {
            label: 'movies',
            emoji: '🎥'
        },
        {
            label: 'cooking',
            emoji: '🌶'
        }
// Same as above, change the emojis to match / relate to your hobbies or interests.
// You can also remove the emojis if you'd like, I just think they look cute :P
    ],
    portfolio: [ // This is where your portfolio projects will be detailed
        {
            title: "QForge",
            live: "https://qforge.vercel.app",
            image: qforge
        },
        {
            title: "iema.ai",
            live: "https://www.iema.ai",
            image: iema
        },
        {
            title: "Smart Switch",
            source: "https://github.com/srijitt/smart-switch/",
            image: smart
        },
    ]
}