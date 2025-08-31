import { WebviewWindow } from "@tauri-apps/api/webviewWindow";

export default function App() {
  const openSubWindow = async () => {
    // 新しいウィンドウを開く
    const photo_selector = new WebviewWindow("sub", {
      url: "/#/sub",
      title: "設定",
      width: 900,
      height: 600,
      visible: true,
      resizable: true,
    });

    // 作成完了イベント
    photo_selector.once("tauri://created", () => {
      console.log("サブウィンドウが作成されました");
    });

    // エラーイベント
    photo_selector.once("tauri://error", (e) => {
      console.error("サブウィンドウ作成に失敗", e);
    });
  }


  return <div>
    <h1>メインウィンドウです</h1>
    <button onClick={openSubWindow}>クリックするとサブウィンドウを開きます</button>
  </div>
}