// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Registry - a tiny practice registry mapping names to owners
contract Registry {
    mapping(string => address) private owners;
    event Registered(string name, address indexed owner);

    function register(string calldata name) external {
        require(bytes(name).length > 0, "Registry: empty name");
        require(owners[name] == address(0), "Registry: already registered");
        owners[name] = msg.sender;
        emit Registered(name, msg.sender);
    }

    function ownerOf(string calldata name) external view returns (address) {
        return owners[name];
    }
}
