/* Updates and future testing registrations. Opens only on explicit request. */
(function(){
'use strict';
const copy={"en":["Register","STAY IN THE LOOP","More Momo adventures await!","Register for game updates, new releases and future testing opportunities.","Selected testers may receive a free download or promo code for a future game. Invitations depend on availability; registering does not guarantee selection or a free game.","Parent or guardian’s email","Enter an email you check regularly. Android and Apple families are welcome.","I’d like to be considered as a tester for future Momo games. (Optional)","I am a parent or guardian aged 18 or older, and I agree to receive Momo Kids Lab game news, updates and any testing invitations I have requested.","Registration privacy","Your email, tester preference and language are sent through FormSubmit to Momokidslab@gmail.com to manage these messages. No child’s personal information is requested. You can unsubscribe or request deletion by emailing us.","Free to register · No purchase required","Maybe later","Close","Registering…","Please enter a valid email and confirm your consent.","We couldn’t confirm your registration. Please try again, or email Momokidslab@gmail.com.","Thank you for registering!","We’ll email you about game updates and new releases. If you requested testing opportunities, we may contact you when a suitable game is ready. Please check your inbox and spam folder.","Tester invitations and free downloads are subject to availability.","You can unsubscribe at any time by contacting Momokidslab@gmail.com."],"es":["Regístrate","RECIBE NOVEDADES","¡Te esperan más aventuras de Momo!","Regístrate para recibir actualizaciones, nuevos lanzamientos y oportunidades de probar futuros juegos.","Algunos testers seleccionados podrán recibir una descarga gratuita o un código promocional de un futuro juego. Las invitaciones dependen de la disponibilidad; registrarse no garantiza ser elegido ni recibir un juego gratis.","Correo del padre, madre o tutor","Usa un correo que revises con frecuencia. ¡Bienvenidas las familias con Android y Apple!","Me gustaría participar como tester de futuros juegos de Momo. (Opcional)","Soy padre, madre o tutor mayor de 18 años y acepto recibir noticias y actualizaciones de Momo Kids Lab, además de las invitaciones de prueba que haya solicitado.","Privacidad del registro","Tu correo, preferencia de pruebas e idioma se envían a través de FormSubmit a Momokidslab@gmail.com para gestionar estos mensajes. No pedimos datos personales de niños. Puedes darte de baja o pedir que borremos tus datos escribiéndonos.","Registro gratuito · Sin obligación de compra","Más tarde","Cerrar","Registrando…","Introduce un correo válido y confirma tu consentimiento.","No pudimos confirmar tu registro. Inténtalo de nuevo o escribe a Momokidslab@gmail.com.","¡Gracias por registrarte!","Te enviaremos novedades y lanzamientos por correo. Si solicitaste pruebas, podremos contactarte cuando haya un juego adecuado. Revisa tu bandeja de entrada y correo no deseado.","Las invitaciones y descargas gratuitas están sujetas a disponibilidad.","Puedes darte de baja en cualquier momento escribiendo a Momokidslab@gmail.com."],"th":["ลงทะเบียน","ติดตามข่าวสาร","การผจญภัยครั้งใหม่ของโมโม่รออยู่!","ลงทะเบียนรับข่าวอัปเดต เกมใหม่ และโอกาสร่วมทดสอบเกมในอนาคต","ผู้ทดสอบที่ได้รับเลือกอาจได้รับสิทธิ์ดาวน์โหลดฟรีหรือโค้ดเกมใหม่ คำเชิญขึ้นอยู่กับจำนวนที่เปิดรับ การลงทะเบียนไม่รับประกันว่าจะได้รับเลือกหรือได้เกมฟรี","อีเมลผู้ปกครอง","ใช้อีเมลที่ตรวจสอบเป็นประจำ ยินดีต้อนรับทั้งครอบครัว Android และ Apple","สนใจร่วมเป็นผู้ทดสอบเกมใหม่ของโมโม่ในอนาคต (ไม่บังคับ)","ฉันเป็นผู้ปกครองอายุ 18 ปีขึ้นไป และยินยอมรับข่าวเกม อัปเดต และคำเชิญทดสอบที่ฉันร้องขอจาก Momo Kids Lab","ความเป็นส่วนตัวในการลงทะเบียน","อีเมล ความสนใจทดสอบ และภาษาจะถูกส่งผ่าน FormSubmit ไปที่ Momokidslab@gmail.com เพื่อจัดการข่าวสารเหล่านี้ ไม่ขอข้อมูลส่วนบุคคลของเด็ก ยกเลิกรับข่าวหรือขอลบข้อมูลได้ทางอีเมล","ลงทะเบียนฟรี · ไม่จำเป็นต้องซื้อ","ไว้ภายหลัง","ปิด","กำลังลงทะเบียน…","กรุณากรอกอีเมลให้ถูกต้องและยืนยันความยินยอม","ไม่สามารถยืนยันการลงทะเบียนได้ กรุณาลองอีกครั้งหรือติดต่อ Momokidslab@gmail.com","ขอบคุณที่ลงทะเบียน!","เราจะส่งข่าวอัปเดตและเกมใหม่ทางอีเมล หากสนใจทดสอบเกม เราอาจติดต่อเมื่อมีเกมที่เหมาะสมพร้อม โปรดตรวจทั้งกล่องขาเข้าและอีเมลขยะ","คำเชิญทดสอบและสิทธิ์ดาวน์โหลดฟรีขึ้นอยู่กับจำนวนที่เปิดรับ","ยกเลิกรับข่าวได้ทุกเวลาโดยติดต่อ Momokidslab@gmail.com"],"zh-CN":["报名","关注最新动态","更多 Momo 冒险等着你！","报名接收游戏更新、新作发布消息，以及未来的测试机会。","获选测试者可能获得未来游戏的免费下载资格或兑换码。邀请取决于名额；报名不保证获选或获得免费游戏。","家长或监护人邮箱","请填写常用邮箱。欢迎 Android 和 Apple 家庭！","我希望被考虑为未来 Momo 游戏的测试者。（可选）","我是年满18岁的家长或监护人，并同意接收 Momo Kids Lab 游戏消息、更新，以及我所申请的测试邀请。","报名隐私","您的邮箱、测试意向和语言将通过 FormSubmit 发送至 Momokidslab@gmail.com，用于管理这些消息。我们不要求儿童个人信息。您可发邮件退订或请求删除数据。","免费报名 · 无需购买","以后再说","关闭","正在报名…","请输入有效邮箱并确认同意。","无法确认报名。请重试，或联系 Momokidslab@gmail.com。","感谢报名！","我们会通过邮件发送游戏更新与新作消息。如申请测试，我们可能在适合的游戏准备好后联系您。请同时查看收件箱和垃圾邮件。","测试邀请及免费下载取决于名额与供应情况。","随时可联系 Momokidslab@gmail.com 退订。"],"ja":["登録する","最新情報をお届け","モモの新しい冒険が待っています！","ゲームの更新、新作のお知らせ、今後のテスト参加の機会を受け取るために登録しましょう。","選ばれたテスターには、今後のゲームの無料ダウンロードやプロモーションコードをご案内する場合があります。招待は募集状況によって異なり、登録によって選出や無料提供が保証されるものではありません。","保護者のメールアドレス","普段確認するメールをご入力ください。Android・Appleのご家庭ともに歓迎です。","今後のモモのゲームのテスター候補として参加したいです。（任意）","私は18歳以上の保護者で、Momo Kids Labのゲーム情報、更新、および希望したテスト参加の招待をメールで受け取ることに同意します。","登録時のプライバシー","メール、テスト参加希望、言語はFormSubmitを通じてMomokidslab@gmail.comに送られ、これらのお知らせの管理に使用されます。子どもの個人情報は求めません。配信停止やデータ削除はメールでご依頼いただけます。","登録無料・購入不要","また今度","閉じる","登録中…","有効なメールアドレスを入力し、同意をご確認ください。","登録を確認できませんでした。再度お試しいただくか、Momokidslab@gmail.comへご連絡ください。","ご登録ありがとうございます！","更新や新作をメールでお知らせします。テストを希望された方には、適切なゲームの準備ができ次第、ご案内する場合があります。受信箱と迷惑メールフォルダをご確認ください。","テスト招待や無料ダウンロードは募集状況により異なります。","配信停止はいつでもMomokidslab@gmail.comへご連絡ください。"]};
const dialog=document.getElementById('news-dialog');
if(!dialog)return;
const form=dialog.querySelector('form'),status=dialog.querySelector('#news-status'),submit=dialog.querySelector('#news-submit');
const panel=dialog.querySelector('#pop-form-panel'),done=dialog.querySelector('#pop-done-panel');
let previousFocus=null,sending=false,statusKey=null;
const language=()=>copy[document.documentElement.lang]?document.documentElement.lang:'en';
const t=key=>copy[language()][key];
function translate(){
dialog.querySelectorAll('[data-news]').forEach(el=>el.textContent=t(Number(el.dataset.news)));
dialog.querySelector('.pop-close').setAttribute('aria-label',t(13));
submit.textContent=t(sending?14:0);
if(statusKey!==null)status.textContent=t(statusKey);
}
function open(){
if(dialog.open)return;
translate();previousFocus=document.activeElement;dialog.showModal();document.body.classList.add('pop-open');
if(window.MomoSprites)window.MomoSprites.act(dialog,'wave');
}
function close(){dialog.close();}
document.querySelectorAll('[data-open-news]').forEach(button=>button.addEventListener('click',open));
dialog.querySelectorAll('[data-news-close]').forEach(button=>button.addEventListener('click',close));
dialog.addEventListener('click',event=>{if(event.target===dialog)close()});
dialog.addEventListener('close',()=>{document.body.classList.remove('pop-open');previousFocus?.focus()});
document.addEventListener('momo-language-change',translate);
form.addEventListener('submit',async event=>{
event.preventDefault();if(sending)return;
const email=form.elements.namedItem('email'),consent=form.elements.namedItem('consent'),tester=form.elements.namedItem('futureTester');
statusKey=null;status.hidden=true;email.removeAttribute('aria-invalid');consent.removeAttribute('aria-invalid');
if(!email.checkValidity()||!consent.checked){
statusKey=15;status.textContent=t(15);status.hidden=false;
if(!email.checkValidity()){email.setAttribute('aria-invalid','true');email.focus()}else{consent.setAttribute('aria-invalid','true');consent.focus()}
return;
}
if(form.elements.namedItem('website').value)return;
sending=true;submit.disabled=true;submit.setAttribute('aria-busy','true');translate();
const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),25000);
try{
const response=await fetch('https://formsubmit.co/ajax/Momokidslab@gmail.com',{
method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},credentials:'omit',signal:controller.signal,
body:JSON.stringify({
email:email.value.trim(),
registration_type:'Momo Kids Lab game news, updates and future testing opportunities',
future_tester:tester.checked?'Yes — interested in future testing invitations':'No — news and updates only',
language:language(),
adult_guardian_and_email_consent:'Confirmed: '+t(8),
consent_notice:t(10),
_subject:'Momo Kids Lab — new updates / future tester registration',
_replyto:email.value.trim(),
_template:'table',
_honey:''
})
});
const result=await response.json();
if(!response.ok || !(result.success===true || result.success==='true'))throw new Error('Submission not confirmed');
panel.hidden=true;done.hidden=false;dialog.querySelector('#news-done-title').focus();
if(window.MomoSprites)window.MomoSprites.act(dialog,'cheer');
}catch(_){statusKey=16;status.textContent=t(16);status.hidden=false;}
finally{clearTimeout(timeout);sending=false;submit.disabled=false;submit.removeAttribute('aria-busy');translate();}
});
translate();
})();