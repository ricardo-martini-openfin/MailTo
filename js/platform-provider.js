import { generateExternalWindowSnapshot, restoreExternalWindowPositionAndState } from './external-window-snapshot.js';

//We have customized out platform provider to keep track of a specific notepad window.
//Look for the "my_platform_notes.txt" file and launch it in notepad or add another external window to this array
const externalWindowsToTrack = [
    {
        name: 'Notepad',
        title: 'my_platform_notes - Notepad'
    }
];

// const overrideCallback = (PlatformProvider) => {
//     class Override extends PlatformProvider {
//         async getUserDecisionForBeforeUnload(payload, callerIdentity) {
//             const { windowShouldClose, viewsPreventingUnload, viewsNotPreventingUnload, windowId, closeType } = payload;

//             // launch dialog and wait for user response
//             const continueWithClose = await showDialog(viewsPreventingUnload, windowId, closeType);

//             if (continueWithClose) {
//                 return { windowShouldClose, viewsToClose: [...viewsNotPreventingUnload, ...viewsPreventingUnload] };
//             } else {
//                 return { windowShouldClose: false, viewsToClose: [] };
//             }
//         }
//     }
//     return new Override();
// }

// fin.Platform.init({ overrideCallback });


// (async () => { 
//     const app = fin.Application.wrapSync({ uuid: 'platform-uuid' });
//     console.log(await app.getInfo())
//     // app.addListener('initialized', (e) => { window.alert('App was initialized'); });
//     await fin.Platform.init({})

// })();

// sample codes
const overrideCallback = (PlatformProvider) => {
    class Override extends PlatformProvider {
        async getUserDecisionForBeforeUnload(payload, callerIdentity) {
            const {
                windowId: { uuid, name },
            } = payload;
            const win = fin.Window.wrapSync({ uuid, name });
            win.hide();
            return { windowShouldClose: false };
        }
    }
    return new Override();
};

fin.Platform.init({ overrideCallback });


// // fin.Platform.init({})
// async function showDialog(viewsPreventingUnload, windowId, closeType) {
//     // Show a dialog and await for user response
//     console.log("Are you sure?")
// }

