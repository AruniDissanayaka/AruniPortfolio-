
"use client";

import { useState } from "react";

// export default function AIAvatar() {
//   const [videoReady, setVideoReady] = useState(false);

//   return (
//     <div className="ai-avatar">
//       {!videoReady && (
//         <div className="ai-avatar-placeholder">
//           <span className="ai-avatar-orbit orbit-one" />
//           <span className="ai-avatar-orbit orbit-two" />
//           <span className="ai-avatar-core">AI</span>
//           <span className="ai-avatar-caption">
//             LOADING AVATAR
//           </span>
//         </div>
//       )}

//       <video
//         className={`ai-avatar-video ${videoReady ? "is-visible" : ""}`}
//         autoPlay
//         muted
//         loop
//         playsInline
//         preload="auto"
//         onCanPlay={() => setVideoReady(true)}
//         onError={() => setVideoReady(false)}
//       >
//         <source src="/videos/aruni2.mp4" type="video/mp4" />
//       </video>
//     </div>
//   );
// }


export default function AIAvatar() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <div className="ai-avatar">
      <video
        suppressHydrationWarning
        className={`ai-avatar-video ${videoReady ? "is-visible" : ""}`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setVideoReady(true)}
        onError={() => setVideoReady(false)}
      >
        <source src="/videos/aruni2.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
