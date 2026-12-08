var posts=["2026/12/07/1/","2026/10/20/ctf-GitHub鎻怭R瀹屾暣瀹炴搷鎵嬪唽/","2026/09/29/ctf-Web淇℃伅鏀堕泦路绾﹀畾浣嶇疆閫熸煡鎵嬪唽/","2026/10/07/ctf-淇÷峰鐗囨嫾鎺ュ畬鏁村鐩樹笌鎿嶄綔鎵嬪唽/","2026/10/20/ctf-SQL娉ㄥ叆鐧诲綍缁曡繃棰樿В/","2026/10/13/ctf-2026绀惧洟鎷涙柊璧涢瑙Ｂ锋柊鎵嬭瑙ｇ増/","2026/12/07/2/","2026/10/20/ctf-PHP闆跺熀纭€閫熸垚/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };