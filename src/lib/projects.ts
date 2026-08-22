export type Project = {
	title: string;
	description: string;
	image: string;
	url: string;
}

export const projects : Project[] = [
	{
		title: 'Flappy Bird on MSP430',
		description: 'Flappy Bird implemented on the MSP430 with a custom ST7735 graphics driver and optimized bitmap rendering. Supports both hardware and simulation.',
		image: '/projects/FlappyBird_MSP430.png',
		url: 'https://github.com/mrtz1503/FlappyBird-MSP430'
	},
	// {
	// 	title: 'Project Two',
	// 	description: 'A technical experiment exploring something interesting.',
	// 	image: '/projects/project-2.webp',
	// 	url: '#'
	// },
	// {
	// 	title: 'Project Three',
	// 	description: 'Another project with a concise explanation.',
	// 	image: '/projects/project-3.webp',
	// 	url: '#'
	// }
];