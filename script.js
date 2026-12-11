
// أكاديمية البرمجة
console.log("أهلاً بك في أكاديمية البرمجة");

// رابط فيديو يوتيوب
function getYouTubeEmbed(url) {
  let videoId = "";

  try {
    const link = new URL(url);

    if (link.hostname.includes("youtu.be")) {
      videoId = link.pathname.slice(1);
    } else {
      videoId = link.searchParams.get("v") || "";
    }
  } catch (error) {
    return "";
  }

  if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
    return "";
  }

  return "https://www.youtube.com/embed/" + videoId;
}
