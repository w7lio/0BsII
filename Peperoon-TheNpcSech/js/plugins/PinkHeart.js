/*:
 * @target MZ
 * @plugindesc Change the color of the heart symbol (♡) to pink in messages.
 * @help This plugin changes the color of the heart symbol (♡) to pink in message windows.
 */

(function() {
    const _Window_Message_convertEscapeCharacters = Window_Message.prototype.convertEscapeCharacters;
    Window_Message.prototype.convertEscapeCharacters = function(text) {
        text = _Window_Message_convertEscapeCharacters.call(this, text);
        text = text.replace(/♡/g, '\x1bC[27]♡\x1bC[0]');
        return text;
    };
})();