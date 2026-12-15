const formatMessage = require('format-message');
const BlockType = require('../../extension-support/block-type');
const ArgumentType = require('../../extension-support/argument-type');
const Cast = require('../../util/cast');

// CattyMod icon
const iconURI = "https://studio.cattymod.app/images/512.png";

/**
 * Class for CattyMod blocks
 * @constructor
 */
class TurboWarpBlocks {
    constructor (runtime) {
        this.runtime = runtime;
    }

    getInfo () {
        return {
            id: 'tw',
            name: 'CattyMod',
            color1: '#1DB4FF',
            color2: '#2490f5',
            color3: '#1a75cc',
            docsURI: 'https://cattymod.app/docs/blocks',
            menuIconURI: iconURI,
            blockIconURI: iconURI,

            blocks: [
                {
                    opcode: 'getLastKeyPressed',
                    text: formatMessage({
                        id: 'tw.blocks.lastKeyPressed',
                        default: 'last key pressed',
                        description: 'Block that returns the last key that was pressed'
                    }),
                    blockType: BlockType.REPORTER
                },
                {
                    opcode: 'getButtonIsDown',
                    text: formatMessage({
                        id: 'tw.blocks.buttonIsDown',
                        default: '[MOUSE_BUTTON] mouse button down?',
                        description: 'Block that returns whether a specific mouse button is down'
                    }),
                    blockType: BlockType.BOOLEAN,
                    arguments: {
                        MOUSE_BUTTON: {
                            type: ArgumentType.NUMBER,
                            menu: 'mouseButton',
                            defaultValue: '0'
                        }
                    }
                },
                {
                    opcode: 'getColorTheme',
                    text: formatMessage({
                        id: 'tw.blocks.getColorTheme',
                        default: 'Get Accent Theme',
                        description: 'Block that returns the current CattyMod color theme'
                    }),
                    blockType: BlockType.REPORTER
                },
                {
                    opcode: 'getGUITheme',
                    text: formatMessage({
                        id: 'tw.blocks.getGUITheme',
                        default: 'Get GUI Theme',
                        description: 'Block that returns the current CattyMod GUI theme'
                    }),
                    blockType: BlockType.REPORTER
                },
                {
                    opcode: 'getGoIcon',
                    text: formatMessage({
                        id: 'tw.blocks.getGoIcon',
                        default: 'Get Go Icon',
                        description: 'Block that returns the currently selected CattyMod go icon'
                    }),
                    blockType: BlockType.REPORTER
                },
                {
                    opcode: 'switchLayout',
                    text: formatMessage({
                        id: 'tw.blocks.switchLayout',
                        default: 'Switch Layout to [LAYOUT]',
                        description: 'Switches between Player, Editor, and Fullscreen layouts'
                    }),
                    blockType: BlockType.COMMAND,
                    arguments: {
                        LAYOUT: {
                            type: ArgumentType.STRING,
                            menu: 'layout',
                            defaultValue: 'player'
                        }
                    }
                },
                {
                    opcode: 'getCurrentLayout',
                    text: formatMessage({
                        id: 'tw.blocks.getCurrentLayout',
                        default: 'Current Layout',
                        description: 'Returns the current CattyMod layout'
                    }),
                    blockType: BlockType.REPORTER
                },

                // Load Project from URL
                {
                    opcode: 'loadProjectFromURL',
                    text: 'Load Project from URL [URL]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        URL: {
                            type: ArgumentType.STRING,
                            defaultValue: 'https://packager.cattymod.app/example.sb3'
                        }
                    }
                },

                // Save Project
                {
                    opcode: 'saveProject',
                    text: 'Save Project as [NAME].[FORMAT]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        NAME: {
                            type: ArgumentType.STRING,
                            defaultValue: 'project'
                        },
                        FORMAT: {
                            type: ArgumentType.STRING,
                            menu: 'saveFormat',
                            defaultValue: 'cmp'
                        }
                    }
                }
            ],

            menus: {
                mouseButton: {
                    items: [
                        {
                            text: formatMessage({
                                id: 'tw.blocks.mouseButton.primary',
                                default: '(0) primary',
                                description: 'Dropdown item to select primary mouse button'
                            }),
                            value: '0'
                        },
                        {
                            text: formatMessage({
                                id: 'tw.blocks.mouseButton.middle',
                                default: '(1) middle',
                                description: 'Dropdown item to select middle mouse button'
                            }),
                            value: '1'
                        },
                        {
                            text: formatMessage({
                                id: 'tw.blocks.mouseButton.secondary',
                                default: '(2) secondary',
                                description: 'Dropdown item to select secondary mouse button'
                            }),
                            value: '2'
                        }
                    ],
                    acceptReporters: true
                },

                layout: {
                    items: [
                        {
                            text: formatMessage({
                                id: 'tw.blocks.layout.player',
                                default: 'Player',
                                description: 'Player layout option'
                            }),
                            value: 'player'
                        },
                        {
                            text: formatMessage({
                                id: 'tw.blocks.layout.editor',
                                default: 'Editor',
                                description: 'Editor layout option'
                            }),
                            value: 'editor'
                        },
                        {
                            text: formatMessage({
                                id: 'tw.blocks.layout.fullscreen',
                                default: 'Fullscreen',
                                description: 'Fullscreen layout option'
                            }),
                            value: 'fullscreen'
                        }
                    ],
                    acceptReporters: false
                },

                saveFormat: {
                    items: [
                        { text: 'cmp', value: 'cmp' },
                        { text: 'pmp', value: 'pmp' },
                        { text: 'snail', value: 'snail' },
                        { text: 'sb3', value: 'sb3' },
                        { text: 'zip', value: 'zip' },
                        { text: 'Current Format', value: 'current' },
                        { text: 'Ask User', value: 'custom' }
                    ],
                    acceptReporters: true
                }
            }
        };
    }

    getLastKeyPressed (args, util) {
        return util.ioQuery('keyboard', 'getLastKeyPressed');
    }

    getButtonIsDown (args, util) {
        const button = Cast.toNumber(args.MOUSE_BUTTON);
        return util.ioQuery('mouse', 'getButtonIsDown', [button]);
    }

    getColorTheme () {
        const storedTheme = localStorage.getItem('tw:theme');

        if (storedTheme === null) return 'Blue';

        const theme = storedTheme.toLowerCase();

        if (theme.includes('red')) return 'Red';
        if (theme.includes('orange')) return 'Orange';
        if (theme.includes('yellow')) return 'Yellow';
        if (theme.includes('green')) return 'Green';
        if (theme.includes('indigo')) return 'Indigo';
        if (theme.includes('violet')) return 'Violet';
        if (theme.includes('purple')) return 'Purple';
        if (theme.includes('rainbow')) return 'Rainbow';

        return 'Blue';
    }

    getGUITheme () {
        const storedTheme = localStorage.getItem('tw:theme');

        if (storedTheme === null) {
            return window.matchMedia('(prefers-color-scheme: dark)').matches ?
                'Dark' :
                'Light';
        }

        const theme = storedTheme.toLowerCase();

        if (theme.includes('midnight')) return 'Midnight';
        if (theme.includes('dark')) return 'Dark';
        if (theme.includes('light')) return 'Light';

        return 'Light';
    }

    getGoIcon () {
        const goIcon = localStorage.getItem('cattymod:goIcon');

        if (goIcon === null) return 'Play Button';

        if (goIcon === 'play') return 'Play Button';
        if (goIcon === 'greenflag') return 'Green Flag';
        if (goIcon === 'blueflag') return 'Blue Flag';
        if (goIcon === 'purpleflag') return 'Purple Flag';

        return '';
    }

    // Layout helpers

    getCurrentLayout () {
        const path = window.location.pathname.replace(/\/+$/, '') || '/';

        if (path === '/fullscreen') return 'fullscreen';
        if (path === '/editor') return 'editor';
        if (path === '/') return 'player';

        return 'unknown';
    }

    findLayoutButton (text) {
        return [...document.querySelectorAll('[role="button"]')]
            .find(element => element.textContent.trim() === text);
    }

    async waitForLayoutButton (getter, timeout = 10000) {
        const start = Date.now();

        while (Date.now() - start < timeout) {
            const button = getter();

            if (button) return button;

            await new Promise(resolve => setTimeout(resolve, 100));
        }

        throw new Error('CattyMod: Layout button not found.');
    }

    async exitFullscreen () {
        const button = await this.waitForLayoutButton(() =>
            document.querySelector('.stage-header_stage-button_hkl9B')
        );

        button.click();

        await this.waitForLayoutButton(() =>
            this.findLayoutButton('See inside') ||
            this.findLayoutButton('See Project Page')
        );
    }

    async switchLayout (args) {
        const target = String(args.LAYOUT).toLowerCase();
        let current = this.getCurrentLayout();

        if (!['player', 'editor', 'fullscreen'].includes(target)) return;
        if (current === target) return;

        if (
            current === 'fullscreen' &&
            (target === 'player' || target === 'editor')
        ) {
            await this.exitFullscreen();
            current = this.getCurrentLayout();
        }

        if (target === 'editor' && current === 'player') {
            const button = await this.waitForLayoutButton(() =>
                this.findLayoutButton('See inside')
            );

            button.click();
        } else if (target === 'player' && current === 'editor') {
            const button = await this.waitForLayoutButton(() =>
                this.findLayoutButton('See Project Page')
            );

            button.click();
        } else if (target === 'fullscreen') {
            const button = await this.waitForLayoutButton(() =>
                document.querySelector('.stage-header_stage-button_hkl9B')
            );

            button.click();
        }
    }

    // Project URL helpers

    loadProjectFromURL (args) {
        const projectURL = Cast.toString(args.URL).trim();

        if (!projectURL) return;

        const url = new URL(window.location.href);

        url.search = '';
        url.hash = '';

        url.searchParams.set('project_url', projectURL);

        window.location.assign(url.toString());
    }

    // Save project with custom filename and format

    async saveProject (args) {
        try {
            const vm = window.vm || window.Scratch?.vm;

            if (!vm) {
                throw new Error('Open the Scratch editor first!');
            }

            let name = Cast.toString(args.NAME).trim() || 'project';
            let format = Cast.toString(args.FORMAT).trim().toLowerCase() || 'cmp';

            // Current Format
            if (format === 'current') {
                format = localStorage.getItem('cattymod:saveFileType') || 'cmp';
                format = format.trim().toLowerCase();
            }

            // Custom Format
            if (format === 'custom') {
                const customFormat = prompt(
                    'Enter a file extension (without the .):',
                    localStorage.getItem('cattymod:saveFileType') || 'cmp'
                );

                // Cancel if user presses Cancel
                if (customFormat === null) return;

                format = customFormat.trim().replace(/^\.+/, '').toLowerCase();

                // Validate extension
                if (!/^[a-z0-9_-]+$/i.test(format)) {
                    alert('Invalid file extension!');
                    return;
                }

                // Store custom format
                localStorage.setItem('cattymod:saveFileType', format);
            }

            // Validate Current Format too
            if (!/^[a-z0-9_-]+$/i.test(format)) {
                format = 'cmp';
            }

            // Remove existing extension from name
            name = name.replace(/\.[^/.]+$/, '');

            // Clean invalid filename characters
            name = name.replace(/[<>:"/\\|?*\x00-\x1F]/g, '_');

            // Get project data
            const data = await vm.saveProjectSb3();

            const blob = new Blob([data], {
                type: 'application/octet-stream'
            });

            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');

            a.href = url;
            a.download = `${name}.${format}`;
            a.click();

            setTimeout(() => URL.revokeObjectURL(url), 5000);

        } catch (e) {
            alert('Save failed: ' + e.message);
        }
    }
}

module.exports = TurboWarpBlocks;
