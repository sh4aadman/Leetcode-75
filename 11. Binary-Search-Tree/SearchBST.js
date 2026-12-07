// Leetcode - Problem List - Problem 700

// Intuition - Typical Binary Search Tree has rules - All values of right side of current root are less than the root value - All values of right side of current root are greater than the root value

class TreeNode {
  constructor(val, left, right) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
}

function searchBST(root, val) {
  if (!root) return null;

  if (root === val) return root;
  else if (val < root.val) return searchBST(root.left, val);
  else return searchBST(root.right, val);
}

// Time Complexity - O(h) | h = Height of the Binary Search Tree
// Space Complexity - O(h) | h = Height of the Binary Search Tree
