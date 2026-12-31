const pageLanguage=location.pathname.endsWith('/index-en.html')?'en':'pl';
let wanted=new URL(location.href).searchParams.get('language');
if(!['pl','en'].includes(wanted)){try{wanted=JSON.parse(localStorage.getItem('ultimate-universe-preferences-v1'))?.language;}catch{}}
if(!['pl','en'].includes(wanted))wanted=pageLanguage;
if(wanted!==pageLanguage){const url=new URL(wanted==='en'?'./index-en.html':'./index.html',location.href);url.searchParams.set('language',wanted);location.replace(url.href);}
else{
 document.documentElement.lang=pageLanguage;
 try{await import(pageLanguage==='en'?'./en.mjs':'./app.mjs');}
 catch(error){console.error(error);const p=document.createElement('p');p.className='load-error';p.role='alert';p.textContent=pageLanguage==='en'?'The app could not be loaded. Close and reopen it.':'Nie udało się wczytać aplikacji. Zamknij ją i otwórz ponownie.';document.body.append(p);}
 delete document.documentElement.dataset.languageLoading;
}
