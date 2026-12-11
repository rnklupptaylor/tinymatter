// Sends www.tinymatter.app to tinymatter.app; everything else is served from the static files in public/.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.tinymatter.app") {
      url.hostname = "tinymatter.app";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
