//=============================================================================
// BZ_MessageOutline.js
// by BlueZoo
// Version: 1.00
//=============================================================================

/*:
 * @plugindesc メッセージの文字アウトラインを不透明に
 *
 * @author BlueZoo
 * @help メッセージの文字アウトラインを透明度ゼロの黒に変更します。
 *
 *--------------------------------------------------
 *
 * 1.利用方法
 * ・プラグインを入れてONにします。
 * 
 * 2.注意
 * ・有償、無償、年齢制限ゲーム等、特に利用制限はありません。
 * ・利用は自己責任になります。製作者は、一切利用に責任を負いません。
 * ・利用報告は不要ですが、利用される場合、
 * 　コンテンツのドキュメント内にクレジット表記をお願いします。
 *
 * 3.禁止
 * ・素材単体での二次配布。
 *
 * 4.サポート
 * ・製作者が利用する目的で作成したため、サポートは行いません。
 *
 */

//=============================================================================

(function() {

  var parameters = PluginManager.parameters('BZ_MessageOutline');

  var Window_Message_resetFontSettings = Window_Base.prototype.resetFontSettings;
  Window_Message.prototype.resetFontSettings = function() {
    Window_Message_resetFontSettings.call(this);
    this.contents.outlineColor = 'rgba(0, 0, 0, 1)';
  };

})();
