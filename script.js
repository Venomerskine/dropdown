export function toggleDropDown (dropdownIdSelector, arrowIdSelector ,showClass, arrowClass) {
    dropdownIdSelector.classlist.toggle(showClass)
    arrowIdSelector.classlist.toggle(arrowClass)
}