// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SecureDataTransfer {
    struct DataRecord {
        address owner;
        string dataHash;  // Encrypted data hash (not plain text)
        address authorizedUser;
        bool accessGranted;
    }

    mapping(uint256 => DataRecord) private records;
    uint256 public recordCount;

    event DataStored(uint256 recordId, address indexed owner, string dataHash);
    event AccessGranted(uint256 recordId, address indexed authorizedUser);

    function storeData(string memory _dataHash, address _authorizedUser) public {
        recordCount++;
        records[recordCount] = DataRecord(msg.sender, _dataHash, _authorizedUser, false);
        emit DataStored(recordCount, msg.sender, _dataHash);
    }

    function grantAccess(uint256 _recordId) public {
        require(msg.sender == records[_recordId].owner, "Not the owner");
        records[_recordId].accessGranted = true;
        emit AccessGranted(_recordId, records[_recordId].authorizedUser);
    }

    function viewData(uint256 _recordId) public view returns (string memory) {
        require(
            msg.sender == records[_recordId].owner ||
            (msg.sender == records[_recordId].authorizedUser && records[_recordId].accessGranted),
            "Unauthorized access"
        );
        return records[_recordId].dataHash;
    }
}
