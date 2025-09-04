// export const CONTAINER_ID = 'layout-container';
// window.addEventListener('DOMContentLoaded', () => {
//     // Before .50 AI version this may throw...
    
//     fin.Platform.Layout.init({ containerId: CONTAINER_ID });
// });

export const CONTAINER_ID = 'layout-container';
window.addEventListener('DOMContentLoaded', () => {
    // Before .50 AI version this may throw...
    fin.Platform.Layout.init({containerId: CONTAINER_ID});
	// const win = fin.Window.wrapSync({uuid: "platform-uuid", name:"foo"});
	// win.on('layout-initialized', async () => {
	// 	await win.center();
    // });
});
// const win = await fin.Window.getCurrent()

// win.on("layout-initialized", ()=> {
//     win.center()
// })


// const app = fin.Application.wrapSync({ uuid: 'platform-uuid' });
// app.addListener('initialized', (e) => { window.alert('App was initialized'); })

// let viewBlurred = 0
// let lastView = null
// const me = fin.me;
//         me.on("view-blurred", () => {
//             viewBlurred ++;
//             console.log("viewBlurred")
//             setTimeout(() => {
//                 console.log("clearing viewblurred")
//                 viewBlurred --;
//             }, 10);
//         });
//         me.on("view-focused", (e) => {
//             lastView= e.viewIdentity;
//             console.log("focusing")
//         })
//         me.on("focused", () => {
//             console.log(viewBlurred, lastView)
//             if (viewBlurred === 0 && lastView) {
//                 setTimeout(() => {
//                     fin.View.wrapSync(lastView).focus()
//                 }, 10);;
//             }
//         })
