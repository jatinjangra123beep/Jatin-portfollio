/**
 * DSA Notes Engine & Reader
 * Contains real, high-quality C++ DSA algorithms, intuition & code viewers
 */
(function() {
  const notesData = {
    arrays: {
      title: "Arrays, Two Pointers & Sliding Window",
      tags: ["C++", "Two Pointers", "Sliding Window", "Frequency Map"],
      complexity: "Time: O(N) | Space: O(1)",
      description: "How to break down continuous subsegments, three-way partitioning, and window contraction.",
      sections: [
        {
          heading: "1. The Dutch National Flag Algorithm (0, 1, 2 Sorting)",
          text: "Instead of counting or dual passes, we maintain three pointers: low, mid, high. Everything before low is 0, everything between low and mid-1 is 1, and everything after high is 2. This does in-place sorting in exactly ONE pass.",
          code: `#include <vector>
#include <algorithm>

void sortColors(std::vector<int>& nums) {
    int low = 0, mid = 0, high = nums.size() - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            std::swap(nums[low++], nums[mid++]);
        } else if (nums[mid] == 1) {
            mid++;
        } else {
            std::swap(nums[mid], nums[high--]);
        }
    }
}`
        },
        {
          heading: "2. Sliding Window Dynamic Contraction",
          text: "When asked for the longest/shortest substring satisfying condition K, expand right edge until condition is violated, then shrink left edge while maintaining state.",
          code: `#include <string>
#include <vector>
#include <algorithm>

int lengthOfLongestSubstring(std::string s) {
    std::vector<int> charMap(256, -1);
    int maxLen = 0, left = 0;
    for (int right = 0; right < s.length(); ++right) {
        if (charMap[s[right]] >= left) {
            left = charMap[s[right]] + 1;
        }
        charMap[s[right]] = right;
        maxLen = std::max(maxLen, right - left + 1);
    }
    return maxLen;
}`
        }
      ]
    },

    trees: {
      title: "Trees, Graphs & Graph Traversals",
      tags: ["C++", "BFS", "DFS", "Cycle Detection", "Dijkstra"],
      complexity: "Time: O(V + E) | Space: O(V)",
      description: "Intuition behind queue-based Level Order BFS, recursion tree unwinding, and undirected graph cycle detection.",
      sections: [
        {
          heading: "1. Cycle Detection in Undirected Graph (BFS Queue)",
          text: "Keep track of node and its direct parent in a queue of pairs. If an adjacent neighbor is visited AND it is NOT the parent of the current node, a cycle must exist.",
          code: `#include <vector>
#include <queue>

bool isCycleBFS(int start, std::vector<std::vector<int>>& adj, std::vector<bool>& vis) {
    std::queue<std::pair<int, int>> q; // {node, parent}
    vis[start] = true;
    q.push({start, -1});

    while (!q.empty()) {
        auto [node, parent] = q.front();
        q.pop();

        for (int neighbor : adj[node]) {
            if (!vis[neighbor]) {
                vis[neighbor] = true;
                q.push({neighbor, node});
            } else if (neighbor != parent) {
                return true; // Cycle detected!
            }
        }
    }
    return false;
}`
        }
      ]
    },

    dp: {
      title: "Dynamic Programming: Breaking Down States",
      tags: ["C++", "Memoization", "Tabulation", "Space Optimization"],
      complexity: "Time: O(N * W) | Space: O(W)",
      description: "My three-step mental framework: 1. Express problem in terms of indices. 2. Explore all choices at that index. 3. Take min/max or sum up possibilities. Optimize 2D matrix down to 1D vector.",
      sections: [
        {
          heading: "1. Space Optimized 0/1 Knapsack Pattern",
          text: "Since each row DP[i][w] depends only on the previous row DP[i-1][w], we iterate weight backwards from max capacity W down to weight[i] to reuse a single 1D array.",
          code: `#include <vector>
#include <algorithm>

int knapsack01(int W, const std::vector<int>& wt, const std::vector<int>& val, int n) {
    std::vector<int> dp(W + 1, 0);

    for (int i = 0; i < n; ++i) {
        // Iterate backwards so we don't overwrite values needed for this state
        for (int w = W; w >= wt[i]; --w) {
            dp[w] = std::max(dp[w], val[i] + dp[w - wt[i]]);
        }
    }
    return dp[W];
}`
        }
      ]
    }
  };

  const modal = document.getElementById('notes-modal');
  const modalTitle = document.getElementById('notes-modal-title');
  const modalBody = document.getElementById('notes-modal-body');
  const closeBtn = document.getElementById('close-notes-btn');

  function openNote(noteKey) {
    const data = notesData[noteKey];
    if (!data || !modal || !modalBody) return;

    modalTitle.textContent = data.title;

    let html = `
      <div class="note-viewer">
        <div class="note-header-card">
          <div>
            <p style="font-weight:700; color:#1e293b; margin-bottom:6px;">${data.description}</p>
            <div class="note-meta-badges">
              <span class="badge-complexity">${data.complexity}</span>
              ${data.tags.map(t => `<span class="badge-tag">${t}</span>`).join('')}
            </div>
          </div>
        </div>
    `;

    data.sections.forEach(sec => {
      html += `
        <div class="note-section-block">
          <h4>${sec.heading}</h4>
          <p>${sec.text}</p>
          <div class="code-wrapper">
            <div class="code-header">
              <span class="code-lang">C++ 20</span>
              <button type="button" class="btn-copy-code" data-code="${encodeURIComponent(sec.code)}">Copy Snippet</button>
            </div>
            <pre class="code-content">${escapeHTML(sec.code)}</pre>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    modalBody.innerHTML = html;

    // Attach copy button listeners
    modalBody.querySelectorAll('.btn-copy-code').forEach(btn => {
      btn.addEventListener('click', async () => {
        const rawCode = decodeURIComponent(btn.getAttribute('data-code'));
        try {
          await navigator.clipboard.writeText(rawCode);
          btn.textContent = 'Copied!';
          if (window.cyberAudio) window.cyberAudio.playSuccess();
          if (window.toast) window.toast('C++ code copied to clipboard!', '💻');
          setTimeout(() => { btn.textContent = 'Copy Snippet'; }, 2000);
        } catch (e) {
          btn.textContent = 'Failed';
        }
      });
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (window.cyberAudio) window.cyberAudio.playLaser();
  }

  function closeNote() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (window.cyberAudio) window.cyberAudio.playClick();
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag));
  }

  // Hook up cards
  document.querySelectorAll('.open-note-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const key = btn.getAttribute('data-note');
      if (key) openNote(key);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeNote);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeNote();
    });
  }

  window.notesApp = { open: openNote, close: closeNote };
})();
