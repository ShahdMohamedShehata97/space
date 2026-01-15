// WRITE YOUR JS CODE HERE
const todayInSpace = document.getElementById("today-in-space");
async function getTodaySpace() {
  var url = await fetch(
    "https://api.nasa.gov/planetary/apod?api_key=v5KwkLvACgrxbYZhGSVlV7ZUXCGDe7ttSdIHjN36"
  );
  var data = await url.json();
  console.log(data);

  displayTodayInSpace(data);
}

getTodaySpace();

function displayTodayInSpace(arr) {
  const todayDate = arr.date;
  console.log(todayDate);

  const formattedDate = new Date(todayDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  console.log(formattedDate);
  var box = "";
  box += `<div class="max-w-7xl mx-auto">
          <div
            class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6"
          >
            <div>
              <h2 class="text-xl md:text-2xl font-space font-bold mb-1">
                Today in Space
              </h2>
              <p id="apod-date" class="text-slate-400 text-xs md:text-sm">
                Astronomy Picture of the Day - ${formattedDate}
              </p>
            </div>
            <div class="flex items-center space-x-2 md:space-x-3">
              <label for="apod-date-input" class="date-input-wrapper">
                <input
                  type="date"
                  id="apod-date-input"
                  class="custom-date-input"
                  value="${formattedDate}"
                  max=""
                  min="1995-06-16"
                />
                <span class="text-sm">${formattedDate}</span>
              </label>
              <button
                id="load-date-btn"
                class="px-3 md:px-4 py-2 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold text-sm flex items-center space-x-1 md:space-x-2"
              >
                <i class="fas fa-search"></i>
                <span class="hidden sm:inline">Load</span>
              </button>
              <button
                id="today-apod-btn"
                class="px-3 md:px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors font-semibold text-sm"
              >
                Today
              </button>
            </div>
          </div>
          <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            <div class="xl:col-span-2">
              <div
                id="apod-image-container"
                class="relative rounded-2xl overflow-hidden group h-[300px] md:h-[400px] lg:h-[600px] bg-slate-800/50 flex items-center justify-center"
              >
                <div id="apod-loading" class="text-center hidden">
                  <i
                    class="fas fa-spinner fa-spin text-4xl text-blue-400 mb-4"
                  ></i>
                  <p class="text-slate-400">Loading today's image...</p>
                </div>
                <!-- Using a placeholder image or one from assets if available. Using a reliable external placeholder for now or a relative path if we knew one. Sticking to a colored placeholder div if no image, but let's try a realistic placeholder or just the rocket icon style used elsewhere if we want to be safe. But user wants design. I'll use a relative path assuming assets exist or a generic space placeholder. -->
                <img
                  id="apod-image"
                  class="w-full h-full object-cover"
                  src="${arr.url}"
                  alt="Astronomy Picture of the Day"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <div class="absolute bottom-6 left-6 right-6">
                    <button
                      class="w-full py-3 bg-white/10 backdrop-blur-md rounded-lg font-semibold hover:bg-white/20 transition-colors"
                    >
                      <i class="fas fa-expand mr-2"></i>View Full Resolution
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="space-y-4 md:space-y-6">
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6"
              >
                <h3
                  id="apod-title"
                  class="text-lg md:text-2xl font-semibold mb-3 md:mb-4"
                >
                  ${arr.title}
                </h3>
                <div
                  class="flex items-center space-x-4 mb-4 text-sm text-slate-400"
                >
                  <span id="apod-date-detail"
                    ><i class="far fa-calendar mr-2"></i>${formattedDate}</span
                  >
                </div>
                <p
                  id="apod-explanation"
                  class="text-slate-300 leading-relaxed mb-4"
                >
                ${arr.explanation}
                </p>
                <div
                  id="apod-copyright"
                  class="text-xs text-slate-400 italic mb-4"
                >
                  &copy;Copyright:${arr.copyright}
                </div>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-3 flex items-center">
                  <i class="fas fa-info-circle text-blue-400 mr-2"></i>
                  Image Details
                </h4>
                <div class="space-y-3 text-sm">
                  <div class="flex justify-between">
                    <span class="text-slate-400">Date</span>
                    <span id="apod-date-info" class="font-medium"
                      >${formattedDate}</span
                    >
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Media Type</span>
                    <span id="apod-media-type" class="font-medium">${arr.media_type}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Source</span>
                    <span class="font-medium">NASA APOD</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;

  todayInSpace.innerHTML = box;
}

const launches = document.getElementById("launches");
const featuredLaunch = document.getElementById("featured-launch");
const sideLinks = document.querySelectorAll("a[data-section]");
const container = document.getElementById("launches-grid");


sideLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const sectionId = link.getAttribute("data-section");
    const targetSection = document.getElementById(sectionId);

    if (targetSection) {
      document
        .querySelectorAll(".app-section")
        .forEach((sec) => sec.classList.add("hidden"));

      targetSection.classList.remove("hidden");
      
    }
  });
});

async function getLaunches() {
  const url = await fetch(
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
  );
  const launchesData = await url.json();
  console.log(launchesData);
  console.log(launchesData.results);
  displayLaunches(launchesData.results);
}
getLaunches();

// function displayLaunches(arr) {
//   function formatDate(x) {
//     const date = new Date(x);

//     return new Intl.DateTimeFormat("en-US", {
//       weekday: "long",
//       year: "numeric",
//       month: "long",
//       day: "2-digit",
//       timeZone: "UTC",
//     }).format(date);
//   }

//   function formatTime(x) {
//     const date = new Date(x);

//     return new Intl.DateTimeFormat("en-US", {
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//       timeZone: "UTC",
//       timeZoneName: "short",
//     }).format(date);
//   }

//   const start = new Date(arr[0].window_start);
//   const end = new Date(arr[0].window_end);

//   const diffMs = end - start;
//   const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

//   var box = "";

//   box += `<div
//               class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
//             >
//               <div
//                 class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
//               ></div>
//               <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
//                 <div class="flex flex-col justify-between">
//                   <div>
//                     <div class="flex items-center gap-3 mb-4">
//                       <span
//                         class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
//                       >
//                         <i class="fas fa-star"></i>
//                         Featured Launch
//                       </span>
//                       <span
//                         class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
//                       >
//                         Go
//                       </span>
//                     </div>
//                     <h3 class="text-3xl font-bold mb-3 leading-tight">
//                       ${arr[0].name}
//                     </h3>
//                     <div
//                       class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
//                     >
//                       <div class="flex items-center gap-2">
//                         <i class="fas fa-building"></i>
//                         <span>SpaceX</span>
//                       </div>
//                       <div class="flex items-center gap-2">
//                         <i class="fas fa-rocket"></i>
//                         <span>${arr[0].rocket.configuration.name}</span>
//                       </div>
//                     </div>
//                     <div
//                       class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
//                     >
//                       <i class="fas fa-clock text-2xl text-blue-400"></i>
//                       <div>
//                         <p class="text-2xl font-bold text-blue-400">${diffDays}</p>
//                         <p class="text-xs text-slate-400">Days Until Launch</p>
//                       </div>
//                     </div>
//                     <div class="grid xl:grid-cols-2 gap-4 mb-6">
//                       <div class="bg-slate-900/50 rounded-xl p-4">
//                         <p
//                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
//                         >
//                           <i class="fas fa-calendar"></i>
//                           Launch Date
//                         </p>
//                         <p class="font-semibold">${formatDate(arr[0].net)}</p>
//                       </div>
//                       <div class="bg-slate-900/50 rounded-xl p-4">
//                         <p
//                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
//                         >
//                           <i class="fas fa-clock"></i>
//                           Launch Time
//                         </p>
//                         <p class="font-semibold">${formatTime(arr[0].net)}</p>
//                       </div>
//                       <div class="bg-slate-900/50 rounded-xl p-4">
//                         <p
//                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
//                         >
//                           <i class="fas fa-map-marker-alt"></i>
//                           Location
//                         </p>
//                         <p class="font-semibold text-sm">${
//                           arr[0].pad.location.name
//                         }</p>
//                       </div>
//                       <div class="bg-slate-900/50 rounded-xl p-4">
//                         <p
//                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
//                         >
//                           <i class="fas fa-globe"></i>
//                           Country
//                         </p>
//                         <p class="font-semibold">${arr[0].pad.country.name}</p>
//                       </div>
//                     </div>
//                     <p class="text-slate-300 leading-relaxed mb-6">
//                       ${arr[0].mission.description}
//                     </p>
//                   </div>
//                   <div class="flex flex-col md:flex-row gap-3">
//                     <button
//                       class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
//                     >
//                       <i class="fas fa-info-circle"></i>
//                       View Full Details
//                     </button>
//                     <div class="icons self-end md:self-center">
//                       <button
//                         class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
//                       >
//                         <i class="far fa-heart"></i>
//                       </button>
//                       <button
//                         class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
//                       >
//                         <i class="fas fa-bell"></i>
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//                 <div class="relative">
//                   <div
//                     class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
//                   >
//                     <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
//                     <div
//                       class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
//                     >
//                        <img src="${
//                          arr[0].image.image_url
//                        }" class="w-100 h-100 " alt="">
//                     </div>
//                     <div
//                       class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
//                     ></div>
//                   </div>
//                 </div>
//               </div>
//             </div>`;

// //   box += `  <div
// //             id="launches-grid"
// //             class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
// //           >
// //             <!-- STATIC LAUNCH CARD 1 -->
// //             <div
// //               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
// //             >
// //               <div
// //                 class="relative h-48 bg-slate-900/50 flex items-center justify-center"
// //               >
// //             <img src="${arr[1].image.image_url}" class="w-100 h-100 " alt="">
// //                 <div class="absolute top-3 right-3">
// //                   <span
// //                     class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
// //                   >
// //                     ${arr[1].status.abbrev}
// //                   </span>
// //                 </div>
// //               </div>
// //               <div class="p-5">
// //                 <div class="mb-3">
// //                   <h4
// //                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
// //                   >
// //                   ${arr[1].name}
// //                   </h4>
// //                   <p class="text-sm text-slate-400 flex items-center gap-2">
// //                     <i class="fas fa-building text-xs"></i>
// //                  ${arr[1].launch_service_provider.name}
// //                   </p>
// //                 </div>
// //                 <div class="space-y-2 mb-4">
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-calendar text-slate-500 w-4"></i>
// //                     <span class="text-slate-300">${formatDate(
// //                       arr[1].net
// //                     )}</span>
// //                   </div>
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-clock text-slate-500 w-4"></i>
// //                     <span class="text-slate-300">${formatTime(
// //                       arr[1].net
// //                     )}</span>
// //                   </div>
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-rocket text-slate-500 w-4"></i>
// //                     <span class="text-slate-300">${
// //                       arr[1].rocket.configuration.name
// //                     }</span>
// //                   </div>
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
// //                     <span class="text-slate-300 line-clamp-1">${
// //                       arr[1].pad.location.name
// //                     }</span>
// //                   </div>
// //                 </div>
// //                 <div
// //                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
// //                 >
// //                   <button
// //                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
// //                   >
// //                     Details
// //                   </button>
// //                   <button
// //                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
// //                   >
// //                     <i class="far fa-heart"></i>
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>
// //             <!-- STATIC LAUNCH CARD 2 -->
// //            <div
// //               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
// //             >
// //               <div
// //                 class="relative h-48 bg-slate-900/50 flex items-center justify-center"
// //               >
// //             <img src="${arr[2].image.image_url}" class="w-100 h-100 " alt="">
// //                 <div class="absolute top-3 right-3">
// //                   <span
// //                     class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
// //                   >
// //                     ${arr[2].status.abbrev}
// //                   </span>
// //                 </div>
// //               </div>
// //               <div class="p-5">
// //                 <div class="mb-3">
// //                   <h4
// //                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
// //                   >
// //                   ${arr[2].name}
// //                   </h4>
// //                   <p class="text-sm text-slate-400 flex items-center gap-2">
// //                     <i class="fas fa-building text-xs"></i>
// //                  ${arr[2].launch_service_provider.name}
// //                   </p>
// //                 </div>
// //                 <div class="space-y-2 mb-4">
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-calendar text-slate-500 w-4"></i>
// //                     <span class="text-slate-300">${formatDate(
// //                       arr[2].net
// //                     )}</span>
// //                   </div>
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-clock text-slate-500 w-4"></i>
// //                     <span class="text-slate-300">${formatTime(
// //                       arr[3].net
// //                     )}</span>
// //                   </div>
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-rocket text-slate-500 w-4"></i>
// //                     <span class="text-slate-300">${
// //                       arr[3].rocket.configuration.name
// //                     }</span>
// //                   </div>
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
// //                     <span class="text-slate-300 line-clamp-1">${
// //                       arr[3].pad.location.name
// //                     }</span>
// //                   </div>
// //                 </div>
// //                 <div
// //                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
// //                 >
// //                   <button
// //                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
// //                   >
// //                     Details
// //                   </button>
// //                   <button
// //                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
// //                   >
// //                     <i class="far fa-heart"></i>
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>
// //             <!-- STATIC LAUNCH CARD 3 -->
// //             <div
// //               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
// //             >
// //               <div
// //                 class="relative h-48 bg-slate-900/50 flex items-center justify-center"
// //               >
// //             <img src="${arr[3].image.image_url}" class="w-100 h-100 " alt="">
// //                 <div class="absolute top-3 right-3">
// //                   <span
// //                     class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
// //                   >
// //                     ${arr[3].status.abbrev}
// //                   </span>
// //                 </div>
// //               </div>
// //               <div class="p-5">
// //                 <div class="mb-3">
// //                   <h4
// //                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
// //                   >
// //                   ${arr[3].name}
// //                   </h4>
// //                   <p class="text-sm text-slate-400 flex items-center gap-2">
// //                     <i class="fas fa-building text-xs"></i>
// //                  ${arr[3].launch_service_provider.name}
// //                   </p>
// //                 </div>
// //                 <div class="space-y-2 mb-4">
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-calendar text-slate-500 w-4"></i>
// //                     <span class="text-slate-300">${formatDate(
// //                       arr[3].net
// //                     )}</span>
// //                   </div>
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-clock text-slate-500 w-4"></i>
// //                     <span class="text-slate-300">${formatTime(
// //                       arr[3].net
// //                     )}</span>
// //                   </div>
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-rocket text-slate-500 w-4"></i>
// //                     <span class="text-slate-300">${
// //                       arr[3].rocket.configuration.name
// //                     }</span>
// //                   </div>
// //                   <div class="flex items-center gap-2 text-sm">
// //                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
// //                     <span class="text-slate-300 line-clamp-1">${
// //                       arr[3].pad.location.name
// //                     }</span>
// //                   </div>
// //                 </div>
// //                 <div
// //                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
// //                 >
// //                   <button
// //                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
// //                   >
// //                     Details
// //                   </button>
// //                   <button
// //                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
// //                   >
// //                     <i class="far fa-heart"></i>
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>`;



//  for(var i=1;i<=3;i++){
//     box+=`<div
//             id="launches-grid"
//             class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
//           >
//             <!-- STATIC LAUNCH CARD 1 -->
//             <div
//               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
//             >
//               <div
//                 class="relative h-48 bg-slate-900/50 flex items-center justify-center"
//               >
//             <img src="${arr[i].image.image_url}" class="w-100 h-100 " alt="">
//                 <div class="absolute top-3 right-3">
//                   <span
//                     class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
//                   >
//                     ${arr[i].status.abbrev}
//                   </span>
//                 </div>
//               </div>
//               <div class="p-5">
//                 <div class="mb-3">
//                   <h4
//                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
//                   >
//                   ${arr[i].name}
//                   </h4>
//                   <p class="text-sm text-slate-400 flex items-center gap-2">
//                     <i class="fas fa-building text-xs"></i>
//                  ${arr[i].launch_service_provider.name}
//                   </p>
//                 </div>
//                 <div class="space-y-2 mb-4">
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-calendar text-slate-500 w-4"></i>
//                     <span class="text-slate-300">${formatDate(
//                       arr[i].net
//                     )}</span>
//                   </div>
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-clock text-slate-500 w-4"></i>
//                     <span class="text-slate-300">${formatTime(
//                       arr[i].net
//                     )}</span>
//                   </div>
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-rocket text-slate-500 w-4"></i>
//                     <span class="text-slate-300">${
//                       arr[i].rocket.configuration.name
//                     }</span>
//                   </div>
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
//                     <span class="text-slate-300 line-clamp-1">${
//                       arr[i].pad.location.name
//                     }</span>
//                   </div>
//                 </div>
//                 <div
//                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
//                 >
//                   <button
//                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
//                   >
//                     Details
//                   </button>
//                   <button
//                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
//                   >
//                     <i class="far fa-heart"></i>
//                   </button>
//                 </div>
//               </div>
//             </div>
//             <!-- STATIC LAUNCH CARD 2 -->
//            <div
//               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
//             >
//               <div
//                 class="relative h-48 bg-slate-900/50 flex items-center justify-center"
//               >
//             <img src="${arr[i+1].image.image_url}" class="w-100 h-100 " alt="">
//                 <div class="absolute top-3 right-3">
//                   <span
//                     class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
//                   >
//                     ${arr[i+1].status.abbrev}
//                   </span>
//                 </div>
//               </div>
//               <div class="p-5">
//                 <div class="mb-3">
//                   <h4
//                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
//                   >
//                   ${arr[i+1].name}
//                   </h4>
//                   <p class="text-sm text-slate-400 flex items-center gap-2">
//                     <i class="fas fa-building text-xs"></i>
//                  ${arr[i+1].launch_service_provider.name}
//                   </p>
//                 </div>
//                 <div class="space-y-2 mb-4">
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-calendar text-slate-500 w-4"></i>
//                     <span class="text-slate-300">${formatDate(
//                       arr[i+1].net
//                     )}</span>
//                   </div>
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-clock text-slate-500 w-4"></i>
//                     <span class="text-slate-300">${formatTime(
//                       arr[i+1].net
//                     )}</span>
//                   </div>
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-rocket text-slate-500 w-4"></i>
//                     <span class="text-slate-300">${
//                       arr[i+1].rocket.configuration.name
//                     }</span>
//                   </div>
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
//                     <span class="text-slate-300 line-clamp-1">${
//                       arr[i+1].pad.location.name
//                     }</span>
//                   </div>
//                 </div>
//                 <div
//                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
//                 >
//                   <button
//                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
//                   >
//                     Details
//                   </button>
//                   <button
//                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
//                   >
//                     <i class="far fa-heart"></i>
//                   </button>
//                 </div>
//               </div>
//             </div>
//             <!-- STATIC LAUNCH CARD 3 -->
//             <div
//               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
//             >
//               <div
//                 class="relative h-48 bg-slate-900/50 flex items-center justify-center"
//               >
//             <img src="${arr[i+2].image.image_url}" class="w-100 h-100 " alt="">
//                 <div class="absolute top-3 right-3">
//                   <span
//                     class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
//                   >
//                     ${arr[i+2].status.abbrev}
//                   </span>
//                 </div>
//               </div>
//               <div class="p-5">
//                 <div class="mb-3">
//                   <h4
//                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
//                   >
//                   ${arr[i+2].name}
//                   </h4>
//                   <p class="text-sm text-slate-400 flex items-center gap-2">
//                     <i class="fas fa-building text-xs"></i>
//                  ${arr[i+2].launch_service_provider.name}
//                   </p>
//                 </div>
//                 <div class="space-y-2 mb-4">
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-calendar text-slate-500 w-4"></i>
//                     <span class="text-slate-300">${formatDate(
//                       arr[i+2].net
//                     )}</span>
//                   </div>
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-clock text-slate-500 w-4"></i>
//                     <span class="text-slate-300">${formatTime(
//                       arr[i+2].net
//                     )}</span>
//                   </div>
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-rocket text-slate-500 w-4"></i>
//                     <span class="text-slate-300">${
//                       arr[i+2].rocket.configuration.name
//                     }</span>
//                   </div>
//                   <div class="flex items-center gap-2 text-sm">
//                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
//                     <span class="text-slate-300 line-clamp-1">${
//                       arr[i+2].pad.location.name
//                     }</span>
//                   </div>
//                 </div>
//                 <div
//                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
//                 >
//                   <button
//                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
//                   >
//                     Details
//                   </button>
//                   <button
//                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
//                   >
//                     <i class="far fa-heart"></i>
//                   </button>
//                 </div>
//               </div>
//             </div>`


// container.innerHTML=box
//  }


          


           
//   launches.innerHTML = box;
// }
// function displayLaunches(arr) {
//   const container = document.getElementById("launches-grid");
//   let box = "";

//   function formatDate(x) {
//     const date = new Date(x);
//     return new Intl.DateTimeFormat("en-US", {
//       weekday: "long",
//       year: "numeric",
//       month: "long",
//       day: "2-digit",
//       timeZone: "UTC",
//     }).format(date);
//   }

//   function formatTime(x) {
//     const date = new Date(x);
//     return new Intl.DateTimeFormat("en-US", {
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//       timeZone: "UTC",
//       timeZoneName: "short",
//     }).format(date);
//   } 

//     const start = new Date(arr[0].window_start);
//   const end = new Date(arr[0].window_end);

//   const diffMs = end - start;
//   const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

//   box+=`<div
//               class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
//             >
//               <div
//                 class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
//               ></div>
//               <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
//                 <div class="flex flex-col justify-between">
//                   <div>
//                     <div class="flex items-center gap-3 mb-4">
//                       <span
//                         class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
//                       >
//                         <i class="fas fa-star"></i>
//                         Featured Launch
//                       </span>
//                       <span
//                         class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
//                       >
//                         Go
//                       </span>
//                     </div>
//                     <h3 class="text-3xl font-bold mb-3 leading-tight">
//                       ${arr[0].name}
//                     </h3>
//                     <div
//                       class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
//                     >
//                       <div class="flex items-center gap-2">
//                         <i class="fas fa-building"></i>
//                         <span>SpaceX</span>
//                       </div>
//                       <div class="flex items-center gap-2">
//                         <i class="fas fa-rocket"></i>
//                         <span>${arr[0].rocket.configuration.name}</span>
//                       </div>
//                     </div>
//                     <div
//                       class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
//                     >
//                       <i class="fas fa-clock text-2xl text-blue-400"></i>
//                       <div>
//                         <p class="text-2xl font-bold text-blue-400">${diffDays}</p>
//                         <p class="text-xs text-slate-400">Days Until Launch</p>
//                       </div>
//                     </div>
//                     <div class="grid xl:grid-cols-2 gap-4 mb-6">
//                       <div class="bg-slate-900/50 rounded-xl p-4">
//                         <p
//                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
//                         >
//                           <i class="fas fa-calendar"></i>
//                           Launch Date
//                         </p>
//                         <p class="font-semibold">${formatDate(arr[0].net)}</p>
//                       </div>
//                       <div class="bg-slate-900/50 rounded-xl p-4">
//                         <p
//                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
//                         >
//                           <i class="fas fa-clock"></i>
//                           Launch Time
//                         </p>
//                         <p class="font-semibold">${formatTime(arr[0].net)}</p>
//                       </div>
//                       <div class="bg-slate-900/50 rounded-xl p-4">
//                         <p
//                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
//                         >
//                           <i class="fas fa-map-marker-alt"></i>
//                           Location
//                         </p>
//                         <p class="font-semibold text-sm">${
//                           arr[0].pad.location.name
//                         }</p>
//                       </div>
//                       <div class="bg-slate-900/50 rounded-xl p-4">
//                         <p
//                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
//                         >
//                           <i class="fas fa-globe"></i>
//                           Country
//                         </p>
//                         <p class="font-semibold">${arr[0].pad.country.name}</p>
//                       </div>
//                     </div>
//                     <p class="text-slate-300 leading-relaxed mb-6">
//                       ${arr[0].mission.description}
//                     </p>
//                   </div>
//                   <div class="flex flex-col md:flex-row gap-3">
//                     <button
//                       class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
//                     >
//                       <i class="fas fa-info-circle"></i>
//                       View Full Details
//                     </button>
//                     <div class="icons self-end md:self-center">
//                       <button
//                         class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
//                       >
//                         <i class="far fa-heart"></i>
//                       </button>
//                       <button
//                         class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
//                       >
//                         <i class="fas fa-bell"></i>
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//                 <div class="relative">
//                   <div
//                     class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
//                   >
//                     <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
//                     <div
//                       class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
//                     >
//                        <img src="${
//                          arr[0].image.image_url
//                        }" class="w-100 h-100 " alt="">
//                     </div>
//                     <div
//                       class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
//                     ></div>
//                   </div>
//                 </div>
//               </div>
//             </div>`

//   for (let i = 1; i < arr.length; i++) {
//     box += `
//       <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
//         <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
//           <img src="${arr[i].image ? arr[i].image.image_url : ''}" class="w-full h-full object-cover" alt="">
//           <div class="absolute top-3 right-3">
//             <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
//               ${arr[i].status ? arr[i].status.abbrev : 'TBD'}
//             </span>
//           </div>
//         </div>
//         <div class="p-5">
//           <div class="mb-3">
//             <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
//               ${arr[i].name}
//             </h4>
//             <p class="text-sm text-slate-400 flex items-center gap-2">
//               <i class="fas fa-building text-xs"></i>
//               ${arr[i].launch_service_provider ? arr[i].launch_service_provider.name : ''}
//             </p>
//           </div>
//           <div class="space-y-2 mb-4">
//             <div class="flex items-center gap-2 text-sm">
//               <i class="fas fa-calendar text-slate-500 w-4"></i>
//               <span class="text-slate-300">${formatDate(arr[i].net)}</span>
//             </div>
//             <div class="flex items-center gap-2 text-sm">
//               <i class="fas fa-clock text-slate-500 w-4"></i>
//               <span class="text-slate-300">${formatTime(arr[i].net)}</span>
//             </div>
//             <div class="flex items-center gap-2 text-sm">
//               <i class="fas fa-rocket text-slate-500 w-4"></i>
//               <span class="text-slate-300">${arr[i].rocket.configuration.name}</span>
//             </div>
//             <div class="flex items-center gap-2 text-sm">
//               <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
//               <span class="text-slate-300 line-clamp-1">${arr[i].pad.location.name}</span>
//             </div>
//           </div>
//           <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
//             <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">Details</button>
//             <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
//               <i class="far fa-heart"></i>
//             </button>
//           </div>
//         </div>
//       </div>
//     `;
//   }

//   container.innerHTML = box;
// }


function displayLaunches(arr) {
  const container = document.getElementById("launches-grid");
  let box = "";



  function formatDate(x) {
    const date = new Date(x);
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "2-digit",
      timeZone: "UTC",
    }).format(date);
  }

  function formatTime(x) {
    const date = new Date(x);
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
      timeZoneName: "short",
    }).format(date);
  }
var box1=''
box1=`<div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        Go
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${arr[0].name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>SpaceX</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${arr[0].rocket.configuration.name}</span>
                      </div>
                    </div>
                
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${formatDate(arr[0].net)}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${formatTime(arr[0].net)}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${
                          arr[0].pad.location.name
                        }</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${arr[0].pad.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      ${arr[0].mission.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    <div
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                    >
                       <img src="${
                         arr[0].image.image_url
                       }" class="w-100 h-100 " alt="">
                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>`

  featuredLaunch.innerHTML=box1
  for (let i = 1; i < arr.length; i++) {
    box += `
      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
        <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
          <img src="${arr[i].image ? arr[i].image.image_url : ''}" class="w-full h-full object-cover" alt="">
          <div class="absolute top-3 right-3">
            <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
              ${arr[i].status ? arr[i].status.abbrev : 'TBD'}
            </span>
          </div>
        </div>
        <div class="p-5">
          <div class="mb-3">
            <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
              ${arr[i].name}
            </h4>
            <p class="text-sm text-slate-400 flex items-center gap-2">
              <i class="fas fa-building text-xs"></i>
              ${arr[i].launch_service_provider ? arr[i].launch_service_provider.name : ''}
            </p>
          </div>
          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-calendar text-slate-500 w-4"></i>
              <span class="text-slate-300">${formatDate(arr[i].net)}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-clock text-slate-500 w-4"></i>
              <span class="text-slate-300">${formatTime(arr[i].net)}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-rocket text-slate-500 w-4"></i>
              <span class="text-slate-300">${arr[i].rocket.configuration.name}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
              <span class="text-slate-300 line-clamp-1">${arr[i].pad.location.name}</span>
            </div>
          </div>
          <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
            <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">Details</button>
            <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  container.innerHTML = box;
}

