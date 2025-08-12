// script.js - completed version

// Element refs
const headerType = document.getElementById('headerType');
const mediaBlock = document.getElementById('mediaBlock');
const mediaKind = document.getElementById('mediaKind');
const imageChooser = document.getElementById('imageChooser');
const otherMediaInfo = document.getElementById('otherMediaInfo');
const imageFile = document.getElementById('imageFile');
const fileName = document.getElementById('fileName');

const bodyText = document.getElementById('bodyText');
const footerText = document.getElementById('footerText');

const previewImgEl = document.getElementById('previewImgEl');
const previewPlaceholder = document.getElementById('previewPlaceholder');
const previewTitle = document.getElementById('previewTitle');
const previewFooter = document.getElementById('previewFooter');
const previewImage = document.getElementById('previewImage');

const addBtn = document.getElementById('addBtn');
const buttonOptions = document.getElementById('buttonOptions');
const ctaList = document.getElementById('ctaList');
const qrRow = document.getElementById('qrRow');

const submitBtn = document.querySelector('.submit-btn');

// simple counters (the HTML places the counters as the next sibling elements)
const bodyCounter = bodyText.nextElementSibling || null;   // shows 0/1024
const footerCounter = footerText.nextElementSibling || null; // shows 0/64

// Initial state
let ctaItems = []; // each item: {type:'website'|'phone', label, value}
let quickReplies = [];

/* -----------------------
   Helper functions
   ----------------------- */

function setPlaceholderText(kind){
  previewPlaceholder.style.display = 'flex';
  previewPlaceholder.textContent = `Selected media: ${kind}`;
  previewImgEl.style.display = 'none';
}

function clearFileInput(){
  imageFile.value = '';
  fileName.textContent = 'No file chosen';
}

function removePreviewImage(){
  previewImgEl.src = '';
  previewImgEl.style.display = 'none';
  previewPlaceholder.style.display = 'flex';
  previewPlaceholder.textContent = 'No header image';
}

/* -----------------------
   Header type / media handling
   ----------------------- */

document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.getElementById("dropdownToggle");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const radioButtons = dropdownMenu.querySelectorAll(".header-select");
  const headerType = document.getElementById("headerType");

  // Media-related elements
  const mediaBlock = document.getElementById("mediaBlock");
  const mediaKind = document.getElementById("mediaKind");
  const imageChooser = document.getElementById("imageChooser");
  const otherMediaInfo = document.getElementById("otherMediaInfo");
  const imageFile = document.getElementById("imageFile");
  const fileName = document.getElementById("fileName");
  const previewImgEl = document.getElementById("previewImgEl");
  const previewPlaceholder = document.getElementById("previewPlaceholder");

  // Functions you already have
  function removePreviewImage() {
    previewImgEl.src = "";
    previewImgEl.style.display = "none";
    previewPlaceholder.style.display = "block";
  }

  function clearFileInput() {
    imageFile.value = "";
    fileName.textContent = "No file chosen";
  }

  function setPlaceholderText(text) {
    previewPlaceholder.textContent = text;
  }

  // Toggle dropdown
  toggleButton.addEventListener("click", function (event) {
    event.stopPropagation();
    dropdownMenu.classList.toggle("show");
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", function () {
    dropdownMenu.classList.remove("show");
  });

  // When a radio option is clicked
  radioButtons.forEach(radio => {
    radio.addEventListener("change", function () {
      // Update button label
      toggleButton.firstChild.textContent = this.value;
      // Update hidden select value
      headerType.value = this.value.toLowerCase();
      // Trigger change event manually so existing logic runs
      headerType.dispatchEvent(new Event("change"));
      dropdownMenu.classList.remove("show");
    });
  });

  // Original headerType change logic
  headerType.addEventListener("change", () => {
    const val = headerType.value;
    if (val === "media") {
      mediaBlock.style.display = "flex";
      mediaKind.value = "image";
      imageChooser.style.display = "block";
      otherMediaInfo.style.display = "none";
    } else {
      mediaBlock.style.display = "none";
      removePreviewImage();
    }
  });

  // Original mediaKind change logic
  mediaKind.addEventListener("change", () => {
    if (mediaKind.value === "image") {
      imageChooser.style.display = "block";
      otherMediaInfo.style.display = "none";
      clearFileInput();
      removePreviewImage();
    } else {
      imageChooser.style.display = "none";
      otherMediaInfo.style.display = "block";
      setPlaceholderText(mediaKind.value);
      clearFileInput();
    }
  });

  // Original imageFile change logic
  imageFile.addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) {
      fileName.textContent = "No file chosen";
      removePreviewImage();
      return;
    }
    fileName.textContent = f.name;

    const reader = new FileReader();
    reader.onload = function (ev) {
      previewImgEl.src = ev.target.result;
      previewImgEl.style.display = "block";
      previewPlaceholder.style.display = "none";
    };
    reader.readAsDataURL(f);
  });
});


/* -----------------------
   Body & footer live update + counters
   ----------------------- */

const BODY_MAX = 1024;
const FOOTER_MAX = 64;

bodyText.addEventListener('input', () => {
  // enforce max
  if(bodyText.value.length > BODY_MAX) bodyText.value = bodyText.value.slice(0, BODY_MAX);
  previewTitle.textContent = bodyText.value || ' ';
  if(bodyCounter) bodyCounter.textContent = `${bodyText.value.length}/${BODY_MAX}`;
});

footerText.addEventListener('input', () => {
  if(footerText.value.length > FOOTER_MAX) footerText.value = footerText.value.slice(0, FOOTER_MAX);
  previewFooter.textContent = footerText.value || ' ';
  if(footerCounter) footerCounter.textContent = `${footerText.value.length}/${FOOTER_MAX}`;
});

/* -----------------------
   Add button -> chooser UI
   ----------------------- */

   addBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent this click from triggering document's listener
  
    buttonOptions.innerHTML = `
      <div class="button-config-dropdown">
        <div class="config-section">
          <h4 class="config-title">Call to action</h4>
          <div class="config-options">
            <label class="config-option" onclick="createCallToActionEditor()">
              <span class="option-text">Website Link</span>
              <span class="option-text">Phone number</span>
            </label>
          </div>
        </div>
        
        <div class="config-divider"></div>
        
        <div class="config-section">
          <h4 class="config-title">Quick reply</h4>
          <div class="config-options">
            <label class="config-option" onclick="createQREditor()">
              <span class="option-text">Quick reply button</span>
            </label>
          </div>
        </div>
      </div>
    `;
  
    // Attach the "click outside" listener
    setTimeout(() => {
      document.addEventListener('click', closeDropdownOnOutsideClick);
    }, 0);
  });
  
  function closeDropdownOnOutsideClick(event) {
    const dropdown = document.querySelector('.button-config-dropdown');
  
    // If dropdown exists and click is outside, close it
    if (dropdown && !dropdown.contains(event.target) && event.target !== addBtn) {
      dropdown.remove();
      document.removeEventListener('click', closeDropdownOnOutsideClick);
    }
  }
  

// Function to create Call to Action Editor (both Website and Phone together)
function createCallToActionEditor() {
  buttonOptions.innerHTML = `
    <div class="cta-editor">
      <div class="cta-section">
        <h4 class="cta-title">Call to action</h4>
        
        <!-- Website Button Block -->
        <div class="ctablock">
          <div class="drag-handle">
            <span class="material-symbols-outlined">drag_indicator</span>
          </div>
          <div class="cta-block">
          
            
            <div class="cta-input-group">
              <label>Button label</label>
              <input type="text" value="Visit Now" class="cta-input">
            </div>
            
            <div class="cta-input-group">
              <label>URL Type</label>
              <select class="cta-select">
                <option value="static" selected>Static</option>
                <option value="dynamic">Dynamic</option>
              </select>
            </div>
            
            <div class="cta-input-group">
              <label>Website URL</label>
              <input type="text" value="zonemedia.co" class="cta-input">
            </div>
          </div>
          <button class="remove-btn" onclick="removeCTA()">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <!-- Phone Button Block -->
        <div class="ctablock">
          <div class="drag-handle">
            <span class="material-symbols-outlined">drag_indicator</span>
          </div>
          <div class="cta-block">
            
            
            <div class="cta-input-group">
              <label>Button label</label>
              <input type="text" value="Call Now" class="cta-input">
            </div>
            
            <div class="cta-input-group">
              <label>Country Code</label>
              <select class="cta-select">
                <option value="+91" selected>India +91</option>
                <option value="+1">USA +1</option>
                <option value="+44">UK +44</option>
              </select>
            </div>
            
            <div class="cta-input-group">
              <label>Phone number</label>
              <input type="text" value="9999999999" class="cta-input">
            </div>
          </div>
          <button class="remove-btn" onclick="removeCTA()">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <!-- Back to Add Button -->
        <div class="back-to-add">
         
        </div>
      </div>
    </div>
  `;
}

// Function to create Quick Reply Editor
function createQREditor() {
  buttonOptions.innerHTML = `
    <div class="cta-editor">
      <div class="cta-section">
        <h4 class="cta-title">Quick reply</h4>
        
        <!-- Quick Reply Button Block -->
        <div class="ctablock">
          <div class="cta-block">
           
            
            
            <div class="cta-input-group">
              <label>Button label</label>
              <input type="text" placeholder="Enter button label here" class="cta-input">
            </div>
          </div>

          <button class="remove-btn" onclick="removeCTA()">
                <span class="material-symbols-outlined">close</span>
              </button>
        </div>
        
        <!-- Back to Add Button -->
        <div class="back-to-add">
          <button onclick="showAddButtonDropdown()" class="back-btn">
            <span class="plus-icon">+</span> Add another button
          </button>
        </div>
      </div>
    </div>
  `;
}

// Function to show the add button dropdown again
function showAddButtonDropdown() {
  buttonOptions.innerHTML = `
    <div class="button-config-dropdown">
      <div class="config-section">
        <h4 class="config-title">Call to action</h4>
        <div class="config-options">
          <label class="config-option" onclick="createCallToActionEditor()">
            <span class="option-text">Call to action</span>
          </label>
        </div>
      </div>
      
      <div class="config-divider"></div>
      
      <div class="config-section">
        <h4 class="config-title">Quick reply</h4>
        <div class="config-options">
          <label class="config-option" onclick="createQREditor()">
            <span class="option-text">Quick reply button</span>
          </label>
        </div>
      </div>
    </div>
  `;
}

// Function to remove CTA
function removeCTA() {
  buttonOptions.innerHTML = '';
}

/* -----------------------
   Call-to-action editor
   ----------------------- */

function createCTAEditor(){
  buttonOptions.innerHTML = `
    <div class="cta-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <strong>Call to action</strong>
        <span class="x-link" id="closeCTA">Close</span>
      </div>

      <div id="ctalistcontainer"></div>

      <div style="display:flex;gap:8px;margin-top:8px">
        <button id="addNewCTA" style="padding:8px 10px;border-radius:8px">+ Add CTA</button>
        <button id="saveCTA" style="padding:8px 10px;border-radius:8px">Save</button>
      </div>
    </div>
  `;
  document.getElementById('closeCTA').addEventListener('click', ()=> buttonOptions.innerHTML = '');
  document.getElementById('addNewCTA').addEventListener('click', () => appendNewCTARow());
  document.getElementById('saveCTA').addEventListener('click', saveCTAs);

  // start with a default two CTAs as in screenshot
  appendNewCTARow({label:'Visit Now', type:'website', val:'zonemedia.co'});
  appendNewCTARow({label:'Call Now', type:'phone', val:'9999999999'});
}

function appendNewCTARow(pref = {}) {
  // If a click event is passed accidentally, avoid using it as pref
  if (pref instanceof Event) pref = {};

  const id = Math.random().toString(36).slice(2,9);
  const container = document.getElementById('ctalistcontainer');

  const div = document.createElement('div');
  div.className = 'cta-card';
  div.dataset.id = id;
  div.innerHTML = `
    <div style="display:flex;gap:8px">
      <input class="grow" type="text" placeholder="Button label" value="${pref.label ? escapeHtml(pref.label) : ''}" data-field="label"/>
      <select data-field="type" style="width:140px;padding:8px 10px;border-radius:6px;border:1px solid var(--border)">
        <option value="website">Website</option>
        <option value="phone">Phone</option>
      </select>
    </div>
    <div style="display:flex;gap:8px;margin-top:8px">
      <input class="grow" type="text" placeholder="Website URL or Phone" value="${pref.val ? escapeHtml(pref.val) : ''}" data-field="val"/>
      <div style="width:30px;display:flex;align-items:center;justify-content:center">
        <span style="cursor:pointer;color:#e04b4b;font-weight:700" class="del-cta">✕</span>
      </div>
    </div>
  `;
  container.appendChild(div);

  // set initial type if provided
  if(pref.type){
    const sel = div.querySelector('select[data-field="type"]');
    if(sel) sel.value = pref.type;
  }

  // wire delete button
  const del = div.querySelector('.del-cta');
  if(del) del.addEventListener('click', ()=> div.remove());
}

/* -----------------------
   Save CTAs -> update preview
   ----------------------- */

function saveCTAs(){
  // read rows
  const rows = Array.from(document.querySelectorAll('#ctalistcontainer .cta-card'));
  ctaItems = rows.map(r => {
    return {
      label: r.querySelector('[data-field="label"]').value || 'Visit',
      type: r.querySelector('[data-field="type"]').value,
      value: r.querySelector('[data-field="val"]').value || ''
    };
  });
  buttonOptions.innerHTML = '';
  renderPreviewCTAs();
}

/* -----------------------
   Quick Reply editor
   ----------------------- */






/* -----------------------
   Render preview CTAs & quick replies
   ----------------------- */

   function renderPreviewCTAs() {
    // render CTAs
    ctaList.innerHTML = '';
    ctaItems.forEach(item => {
      const a = document.createElement('a');
      a.className = 'btn-preview';
  
      let iconHtml = '';
  
      if (item.type === 'website') {
        // "Visit now" icon
        iconHtml = `<span class="material-symbols-outlined">share_windows</span>`;
  
        const raw = (item.value || '').trim();
        if (raw) {
          const href = (raw.startsWith('http://') || raw.startsWith('https://')) ? raw : 'https://' + raw;
          a.href = href;
          a.target = '_blank';
        } else {
          a.href = '#';
        }
      } else {
        // "Call now" icon
        iconHtml = `<span class="material-symbols-outlined">call</span>`;
  
        const phone = (item.value || '').trim();
        a.href = phone ? `tel:${phone}` : '#';
      }
  
      a.innerHTML = `${iconHtml}<span>${escapeHtml(item.label)}</span>`;
      ctaList.appendChild(a);
    });
  
    // render quick replies
    qrRow.innerHTML = '';
    quickReplies.forEach(q => {
      const div = document.createElement('div');
      div.className = 'qr-chip';
      div.textContent = q;
      qrRow.appendChild(div);
    });
  }
  

/* -----------------------
   Utilities
   ----------------------- */

function escapeHtml(str){
  if(!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* -----------------------
   Init / default state
   ----------------------- */

(function init(){
  previewTitle.textContent = bodyText.value;
  previewFooter.textContent = footerText.value;
  if(bodyCounter) bodyCounter.textContent = `${bodyText.value.length}/${BODY_MAX}`;
  if(footerCounter) footerCounter.textContent = `${footerText.value.length}/${FOOTER_MAX}`;
  removePreviewImage();

  // create default CTAs to match screenshot example
  ctaItems = [
    {label:'Visit Now', type:'website', value:'zonemedia.co'},
    {label:'Call Now', type:'phone', value:'9999999999'}
  ];
  quickReplies = [];
  renderPreviewCTAs();

  // ensure header/media UI matches default select value
  const evt = new Event('change');
  headerType.dispatchEvent(evt);
  mediaKind.dispatchEvent(evt);
})();

/* -----------------------
   Demo: submit button (logs current template config)
   ----------------------- */

if(submitBtn) {
  submitBtn.addEventListener('click', () => {
    const payload = {
      headerType: headerType.value,
      mediaKind: mediaKind.value,
      body: bodyText.value,
      footer: footerText.value,
      ctaItems,
      quickReplies
    };
    console.log('Template payload:', payload);
    // you can replace this with an actual POST to your server
    alert('Template data logged to console.');
  });
}

const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("sidebarToggle");
const closeBtn = document.getElementById("sidebarClose");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.add("open");
});

closeBtn.addEventListener("click", () => {
  sidebar.classList.remove("open");
});

