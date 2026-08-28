window.MB_PAGE_NAV = {
  title: "論文解説",
  items: [
    {
      id: "overview",
      label: "概要と全体像",
      href: "index.html",
      children: [
        { id: "overview-question", label: "論文が問うもの", href: "index.html#overview-question" },
        { id: "overview-map", label: "数式マップ", href: "index.html#overview-map" }
      ]
    },
    {
      id: "chapter-1",
      label: "1. Heavy-user bias の直感",
      href: "chapter-1.html",
      children: [
        { id: "section-1-1", label: "1.1 外的妥当性", href: "chapter-1.html#section-1-1" },
        { id: "section-1-2", label: "1.2 200人の例", href: "chapter-1.html#section-1-2" },
        { id: "section-1-3", label: "1.3 なぜ期間を延ばすだけでは弱いか", href: "chapter-1.html#section-1-3" }
      ]
    },
    {
      id: "chapter-2",
      label: "2. 記号・仮定・観測モデル",
      href: "chapter-2.html",
      children: [
        { id: "section-2-1", label: "2.1 記号", href: "chapter-2.html#section-2-1" },
        { id: "section-2-2", label: "2.2 3つの仮定", href: "chapter-2.html#section-2-2" },
        { id: "section-2-3", label: "2.3 式(1)と観測アウトカム", href: "chapter-2.html#section-2-3" }
      ]
    },
    {
      id: "chapter-3",
      label: "3. Heavy-user bias の数式導出",
      href: "chapter-3.html",
      children: [
        { id: "section-3-1", label: "3.1 指標と式(2)(3)", href: "chapter-3.html#section-3-1" },
        { id: "section-3-2", label: "3.2 選択条件と式(4)", href: "chapter-3.html#section-3-2" },
        { id: "section-3-3", label: "3.3 Model 1 と式(5)(6)", href: "chapter-3.html#section-3-3" },
        { id: "section-3-4", label: "3.4 式(7)〜(9)の導出", href: "chapter-3.html#section-3-4" },
        { id: "section-3-5", label: "3.5 Proposition 1 と式(10)", href: "chapter-3.html#section-3-5" }
      ]
    },
    {
      id: "chapter-4",
      label: "4. Jackknife 補正とシミュレーション",
      href: "chapter-4.html",
      children: [
        { id: "section-4-1", label: "4.1 1/k バイアスを消す", href: "chapter-4.html#section-4-1" },
        { id: "section-4-2", label: "4.2 Algorithm 1", href: "chapter-4.html#section-4-2" },
        { id: "section-4-3", label: "4.3 Proposition 2", href: "chapter-4.html#section-4-3" },
        { id: "section-4-4", label: "4.4 シミュレーション", href: "chapter-4.html#section-4-4" },
        { id: "section-4-5", label: "4.5 Double average と限界", href: "chapter-4.html#section-4-5" }
      ]
    }
  ]
};
