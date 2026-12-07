// Leetcode - Problem List - Problem 450

// Intuition - Need to locate it using the BST property (left children are smaller, right children are larger) - handle three cases: if the node has no left child, replace it with its right child; if no right child, replace with the left chil; if the node has both children - find the in-order successor (the smallest node in the right subtree), copy its value to the current node, and then delete that successor node - swaps values rather than restructuring pointers.

class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function deleteNode(root, key) {
  if (!root) return root;

  if (key < root.val) root.left = deleteNode(root.left, key);
  else if (key > root.val) root.right = deleteNode(root.right, key);
  else {
    if (!root.left) return root.right;
    else if (!root.right) return root.left;

    let current = root.right;
    while (current.left) {
      current = current.left;
    }
    root.val = current.val;
    root.right = deleteNode(root.right, root.val);
  }

  return root;
}

// Time Complexity - O(h) | h = Height of the Binary Search Tree
// Space Complexity - O(h) | h = Recusrion Stack

// Approach - 02
// Intuition -  After finding the in-order successor (leftmost node in the right subtree) - attach the left subtree of the deleted node as the left child of this successor - return the right subtree as the replacement - avoids value copying and removes the node in a single pass through the tree.

function deleteNode(root, key) {
  if (!root) return root;

  if (key < root.val) root.left = deleteNode(root.left, key);
  else if (key > root.val) root.right = deleteNode(root.right, key);
  else {
    if (!root.left) return root.right;
    else if (!root.right) return root.left;

    let current = root.right;
    while (current.left) {
      current = current.left;
    }
    current.left = root.left;
    let res = root.right;
    root = null;
    return res;
  }

  return root;
}

// Time Complexity - O(h) | h = Height of the Binary Search Tree
// Space Complexity - O(h) | h = Recusrion Stack

// Approach - 03
// Intuition -  After finding the in-order successor (leftmost node in the right subtree) - attach the left subtree of the deleted node as the left child of this successor - return the right subtree as the replacement - avoids value copying and removes the node in a single pass through the tree.

function deleteNode(root, key) {
  if (!root) return root;

  let parent = null;
  let current = root;

  while (current && current.val !== key) {
    parent = current;
    if (key < current.val) current = current.left;
    else current = current.right;
  }

  if (!current) return root;

  if (!current.left || !current.right) {
    const child = current.left || current.right;
    if (!parent) return child;
    if (parent.left === current) parent.left = child;
    else parent.right = child;
  } else {
    let par = null;
    const delNode = current;
    current = current.right;
    while (current.left) {
      par = current;
      current = current.left;
    }

    if (par) {
      par.left = current.right;
      current.right = delNode.right;
    }
    current.left = delNode.left;

    if (!parent) return current;

    if (parent.left === delNode) parent.left = current;
    else parent.right = current;
  }

  return root;
}

// Time Complexity - O(h) | h = Height of the Binary Search Tree
// Space Complexity - O(1)
