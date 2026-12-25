(() => {
  const bib = `@misc{zhang2026unifiedarenallmagents,
  title = {A Unified Arena for LLM Agents across Diverse Eurogame},
  author = {Fengrui Zhang and Xiang Li and Ruomeng Ding and Jiayi Yuan and
            Yuchen Huang and Zhaoyang Han and Xiaoliang Wang and Daoyuan Chen and Yaliang Li},
  year = {2026},
  eprint = {2610.35773},
  archivePrefix = {arXiv},
  primaryClass = {cs.AI},
  url = {https://arxiv.org/abs/2610.35773}
}`;
  const section = document.createElement("section");
  section.id = "citation";
  section.setAttribute("aria-labelledby", "citation-title");
  section.innerHTML = `
    <div class="citation-heading">
      <h2 id="citation-title"><span lang="en">Citation</span><span lang="zh-CN">引用</span></h2>
      <a href="https://arxiv.org/abs/2610.35773">arXiv:2610.35773 ↗</a>
    </div>
    <p><span lang="en">If you find this work helpful, please consider citing our paper.</span><span lang="zh-CN">如果你觉得这项工作对你有帮助，欢迎引用我们的论文。</span></p>
    <div class="citation-box">
      <div class="citation-bar"><strong>BibTeX</strong>
        <button type="button" aria-live="polite"><span lang="en">Copy BibTeX</span><span lang="zh-CN">复制 BibTeX</span></button>
      </div>
      <pre><code></code></pre>
    </div>`;
  const code = section.querySelector("code");
  code.textContent = bib;
  const button = section.querySelector("button");
  const labels = button.innerHTML;
  let timer;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(bib);
      button.innerHTML = '<span lang="en">Copied</span><span lang="zh-CN">已复制</span>';
    } catch {
      window.getSelection().selectAllChildren(code);
      button.innerHTML = '<span lang="en">Copy manually</span><span lang="zh-CN">请手动复制</span>';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { button.innerHTML = labels; }, 2200);
  };
  function mount() {
    const shell = document.querySelector(".intro-shell");
    if (!shell || section.isConnected) return;
    shell.append(section);
    if (location.hash === "#citation") section.scrollIntoView();
  }
  mount();
  new MutationObserver(mount).observe(document.body, { childList: true, subtree: true });
})();
